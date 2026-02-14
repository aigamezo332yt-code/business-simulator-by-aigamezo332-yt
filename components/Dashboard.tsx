import React, { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { Card } from './ui/Card';
import { BUSINESSES } from '../data/businesses';
import { Star, TrendingUp, DollarSign, Calendar, Building2 } from 'lucide-react';
import { EconomyEngine } from '../services/EconomyEngine';
import { UPGRADES } from '../data/businesses';
import { adManager } from '../services/AdManager';

export const Dashboard: React.FC = () => {
  const { state } = useGame();
  
  useEffect(() => {
    // Inject Native Banner when Dashboard mounts
    adManager.showNativeBanner('native-banner-container');
  }, []);
  
  // Calculate total daily stats across all businesses
  let totalDailyRevenue = 0;
  let totalDailyExpenses = 0;
  let totalDailyProfit = 0;

  state.ownedBusinessIds.forEach(id => {
    const biz = BUSINESSES.find(b => b.id === id);
    if (biz) {
      const stats = EconomyEngine.calculateDailyRevenue(state, biz, UPGRADES, state.employees);
      totalDailyRevenue += stats.revenue;
      totalDailyExpenses += stats.expenses;
      totalDailyProfit += stats.profit;
    }
  });

  const formatMoney = (n: number) => `$${n.toLocaleString()}`;

  return (
    <div className="space-y-4">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Empire Dashboard
        </h1>
        <p className="text-gray-500 text-sm">
           Day {state.day} • {state.ownedBusinessIds.length} Businesses • {state.employees.length} Employees
        </p>
      </header>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-none">
          <div className="flex flex-col">
            <span className="text-green-100 text-xs font-medium uppercase tracking-wider">Cash</span>
            <div className="flex items-center mt-1">
              <DollarSign size={20} className="mr-1 opacity-80" />
              <span className="text-2xl font-bold">{formatMoney(state.cash)}</span>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-none">
          <div className="flex flex-col">
            <span className="text-blue-100 text-xs font-medium uppercase tracking-wider">Profit/Day</span>
            <div className="flex items-center mt-1">
              <TrendingUp size={20} className="mr-1 opacity-80" />
              <span className="text-2xl font-bold">{formatMoney(totalDailyProfit)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Status Indicators */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="flex flex-col items-center justify-center py-3">
          <Star className={`mb-1 ${state.reputation >= 4 ? 'text-yellow-500 fill-yellow-500' : 'text-yellow-400'}`} size={20} />
          <span className="text-xs text-gray-500 font-semibold">Reputation</span>
          <span className="font-bold text-gray-800">{state.reputation.toFixed(1)}</span>
        </Card>
        
        <Card className="flex flex-col items-center justify-center py-3">
          <Building2 className="mb-1 text-purple-500" size={20} />
          <span className="text-xs text-gray-500 font-semibold">Owned</span>
          <span className="font-bold text-gray-800">{state.ownedBusinessIds.length}</span>
        </Card>

        <Card className="flex flex-col items-center justify-center py-3">
          <TrendingUp className={`mb-1 ${state.marketDemand >= 1 ? 'text-green-500' : 'text-red-500'}`} size={20} />
          <span className="text-xs text-gray-500 font-semibold">Market</span>
          <span className="font-bold text-gray-800">{(state.marketDemand * 100).toFixed(0)}%</span>
        </Card>
      </div>

      {/* Native Ad Container */}
      <div id="native-banner-container" className="w-full min-h-[100px] bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
        {/* Adsterra Native Banner will be injected here */}
      </div>

      {/* Recent Activity / Log */}
      <Card title="Latest Financials" className="mt-4">
        {state.history.length > 0 ? (
          <div className="space-y-3">
            {state.history.slice(0, 3).map((record, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                <span className="text-gray-500">Day {record.day}</span>
                <div className="flex space-x-4">
                  <span className="text-green-600 font-medium">+{formatMoney(record.revenue)}</span>
                  <span className="text-red-500">-{formatMoney(record.expenses)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-4 text-sm">No history yet. Start your business!</div>
        )}
      </Card>

      {state.ownedBusinessIds.length === 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mt-4 animate-pulse">
          <h3 className="text-blue-800 font-semibold">Welcome, Entrepreneur!</h3>
          <p className="text-blue-600 text-sm mt-1">Go to the <strong>Biz</strong> tab to purchase your first business and start your empire.</p>
        </div>
      )}
    </div>
  );
};