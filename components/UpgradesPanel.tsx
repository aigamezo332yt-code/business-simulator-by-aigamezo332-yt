import React from 'react';
import { useGame } from '../context/GameContext';
import { UPGRADES } from '../data/businesses';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ArrowUpCircle, CheckCircle2 } from 'lucide-react';

export const UpgradesPanel: React.FC = () => {
  const { state, dispatch, showNotification } = useGame();

  if (state.ownedBusinessIds.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
        <div className="bg-gray-100 p-4 rounded-full mb-4">
           <ArrowUpCircle size={48} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-700">No Business Yet</h2>
        <p className="text-gray-500 mt-2">You need to start a business before purchasing upgrades.</p>
      </div>
    );
  }

  const handleBuyUpgrade = (id: string) => {
    const upgrade = UPGRADES.find(u => u.id === id);
    if (!upgrade) return;

    if (state.cash < upgrade.cost) {
      showNotification("Not enough money!", "error");
      return;
    }

    dispatch({ type: 'BUY_UPGRADE', payload: id });
    showNotification("Upgrade purchased!");
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Global Upgrades</h2>
        <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">Cash: ${state.cash.toLocaleString()}</span>
      </div>

      <div className="grid gap-3">
        {UPGRADES.map((upgrade) => {
          const isPurchased = state.upgrades.includes(upgrade.id);
          const canAfford = state.cash >= upgrade.cost;

          return (
            <Card key={upgrade.id} className={`transition-all ${isPurchased ? 'opacity-75 bg-gray-50' : ''}`}>
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-800">{upgrade.name}</h3>
                    {isPurchased && <CheckCircle2 size={16} className="text-green-500" />}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{upgrade.description}</p>
                  <p className="text-xs text-blue-600 mt-1 font-medium">
                    Effect: {upgrade.type === 'risk_reduction' ? 'Reduces Risk' : `+${Math.round((upgrade.multiplier - 1) * 100)}% ${upgrade.type}`}
                  </p>
                </div>
                <div className="ml-4 flex flex-col items-end">
                  {isPurchased ? (
                     <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">Active</span>
                  ) : (
                    <Button 
                      size="sm" 
                      onClick={() => handleBuyUpgrade(upgrade.id)}
                      variant={canAfford ? 'primary' : 'outline'}
                      className={!canAfford ? 'border-red-200 text-red-400' : ''}
                    >
                      ${upgrade.cost.toLocaleString()}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};