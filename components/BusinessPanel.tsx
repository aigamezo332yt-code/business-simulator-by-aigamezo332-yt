import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { BUSINESSES, UPGRADES } from '../data/businesses';
import { EconomyEngine } from '../services/EconomyEngine';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { 
  Coffee, ShoppingCart, Droplets, Gamepad2, Lock, Check,
  GlassWater, Newspaper, Flower2, Truck, Shirt, Waves, Smartphone,
  Scissors, Croissant, Dumbbell, Book, Pizza, Fuel, Clapperboard,
  Music, Home, Code, Megaphone, Plane, Building, DollarSign, Pill,
  Factory, Ship, Rocket, Bot, Zap, Globe, Anchor, Camera, Gem,
  Cpu, Radio, Hammer, Utensils, Monitor, Landmark, Coins, Server,
  Atom, Construction, ChevronDown, ChevronUp
} from 'lucide-react';

const ICON_MAP: any = {
  Coffee, ShoppingCart, Droplets, Gamepad2,
  GlassWater, Newspaper, Flower2, Truck, Shirt, Waves, Smartphone,
  Scissors, Croissant, Dumbbell, Book, Pizza, Fuel, Clapperboard,
  Music, Home, Code, Megaphone, Plane, Building, DollarSign, Pill,
  Factory, Ship, Rocket, Bot, Zap, Globe, Anchor, Camera, Gem,
  Cpu, Radio, Hammer, Utensils, Monitor, Landmark, Coins, Server,
  Atom, Construction
};

export const BusinessPanel: React.FC = () => {
  const { state, dispatch, showNotification } = useGame();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  const handleBuy = (id: string) => {
    const biz = BUSINESSES.find(b => b.id === id);
    if (!biz) return;
    
    if (state.cash < biz.cost) {
      showNotification("Not enough money!", "error");
      return;
    }
    
    dispatch({ type: 'BUY_BUSINESS', payload: id });
    showNotification(`Purchased ${biz.name}!`);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getIcon = (iconName: string) => {
    return ICON_MAP[iconName] || Coffee;
  };

  const ownedBusinesses = BUSINESSES.filter(b => state.ownedBusinessIds.includes(b.id));
  const availableBusinesses = BUSINESSES.filter(b => !state.ownedBusinessIds.includes(b.id));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Business Empire</h2>
      
      {/* Owned Section */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-indigo-800">Your Properties ({ownedBusinesses.length})</h3>
        {ownedBusinesses.length === 0 && (
          <div className="text-sm text-gray-500 italic p-4 bg-gray-50 rounded-lg text-center">
            You don't own any businesses yet.
          </div>
        )}
        {ownedBusinesses.map(biz => {
          const Icon = getIcon(biz.icon);
          const stats = EconomyEngine.calculateDailyRevenue(state, biz, UPGRADES, state.employees);
          const isExpanded = expandedId === biz.id;

          return (
             <div 
                key={biz.id} 
                onClick={() => toggleExpand(biz.id)}
                className="bg-indigo-50 border border-indigo-100 rounded-xl overflow-hidden transition-all duration-200 active:scale-[0.99] cursor-pointer shadow-sm"
             >
               <div className="p-4 flex items-center justify-between">
                 <div className="flex items-center space-x-3">
                   <div className="p-2 bg-indigo-100 rounded-full">
                      <Icon size={20} className="text-indigo-600" />
                   </div>
                   <div>
                     <h3 className="font-bold text-indigo-900">{biz.name}</h3>
                     <p className="text-xs text-indigo-700 font-medium">Click to manage</p>
                   </div>
                 </div>
                 <div className="flex items-center space-x-2">
                    <span className="text-xs bg-indigo-200 text-indigo-800 px-2 py-1 rounded-full flex items-center">
                        <Check size={12} className="mr-1"/> Owned
                    </span>
                    {isExpanded ? <ChevronUp size={16} className="text-indigo-400"/> : <ChevronDown size={16} className="text-indigo-400"/>}
                 </div>
               </div>

               {/* Expanded Details */}
               {isExpanded && (
                 <div className="px-4 pb-4 pt-0 animate-fade-in">
                    <div className="border-t border-indigo-200 pt-3">
                      <p className="text-sm text-gray-600 italic mb-3">{biz.description}</p>
                      
                      <div className="bg-white/50 rounded-lg p-3 grid grid-cols-2 gap-y-2 text-sm">
                        <span className="text-gray-500">Revenue:</span>
                        <span className="text-right font-bold text-green-700">+${stats.revenue.toLocaleString()}/day</span>
                        
                        <span className="text-gray-500">Expenses:</span>
                        <span className="text-right font-medium text-red-500">-${stats.expenses.toLocaleString()}/day</span>
                        
                        <div className="col-span-2 border-t border-indigo-100 my-1"></div>
                        
                        <span className="font-bold text-indigo-900">Net Profit:</span>
                        <span className="text-right font-bold text-indigo-600">+${stats.profit.toLocaleString()}/day</span>
                      </div>
                      
                      <div className="mt-3 flex items-center justify-between text-xs text-indigo-400">
                        <span>Risk Level: {biz.riskLevel}</span>
                        <span>Growth: {((biz.growthRate - 1) * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                 </div>
               )}
             </div>
          );
        })}
      </div>

      {/* Available Section */}
      <div className="space-y-3 pt-4 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700">Market Opportunities</h3>
        {availableBusinesses.length === 0 && (
          <p className="text-sm text-green-600 font-bold text-center">You own every business type! You are a tycoon!</p>
        )}
        {availableBusinesses.map((biz) => {
          const Icon = getIcon(biz.icon);
          const canAfford = state.cash >= biz.cost;

          return (
            <Card key={biz.id}>
              <div className="flex justify-between items-start">
                <div className="flex space-x-3">
                  <div className="p-3 rounded-lg bg-gray-100 text-gray-500">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{biz.name}</h3>
                    <p className="text-xs text-gray-500 leading-tight mt-1 max-w-[200px]">{biz.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">Risk: {biz.riskLevel}</span>
                       <span className="text-xs bg-green-50 px-2 py-0.5 rounded text-green-700">Growth: {((biz.growthRate - 1) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between border-t pt-3 border-gray-50">
                <div className="text-sm">
                  <span className="text-gray-400 text-xs block">Startup Cost</span>
                  <span className={`font-bold ${canAfford ? 'text-gray-800' : 'text-red-500'}`}>${biz.cost.toLocaleString()}</span>
                </div>
                <Button 
                  onClick={() => handleBuy(biz.id)} 
                  variant={canAfford ? 'primary' : 'secondary'}
                  size="sm"
                  className={!canAfford ? 'opacity-80' : ''}
                >
                  {!canAfford && <Lock size={12} className="mr-1 inline" />}
                  Buy Now
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};