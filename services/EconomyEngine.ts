import { GameState, BusinessType, Upgrade, Employee } from '../types';
import { MARKET_VOLATILITY } from '../constants';

export class EconomyEngine {
  
  static calculateDailyRevenue(
    state: GameState, 
    business: BusinessType, 
    upgrades: Upgrade[],
    employees: Employee[]
  ): { revenue: number; expenses: number; profit: number } {
    
    // 1. Base Revenue modified by Market Demand
    let base = business.baseRevenue * state.marketDemand;

    // 2. Reputation Multiplier (0.5x to 1.5x based on 0-5 stars)
    const reputationMult = 0.5 + (state.reputation / 5);
    base *= reputationMult;

    // 3. Upgrade Multipliers
    const activeUpgrades = upgrades.filter(u => state.upgrades.includes(u.id));
    const revenueMult = activeUpgrades
      .filter(u => u.type === 'revenue')
      .reduce((acc, curr) => acc * curr.multiplier, 1);
    
    const efficiencyMult = activeUpgrades
      .filter(u => u.type === 'efficiency')
      .reduce((acc, curr) => acc * curr.multiplier, 1);

    // 4. Employee Impact
    const employeeBoost = employees.reduce((acc, emp) => acc + (emp.skill * 0.1), 0); // Each employee adds skill based boost
    const totalSalary = employees.reduce((acc, emp) => acc + emp.salary, 0);

    // 5. Final Calculation
    const grossRevenue = base * revenueMult * (1 + employeeBoost);
    
    // Expenses (Simulate overhead as 30% of base, reduced by efficiency)
    const overhead = (business.baseRevenue * 0.3) / efficiencyMult;
    const loanInterest = state.loan.amount * state.loan.interestRate;
    
    const totalExpenses = overhead + totalSalary + loanInterest;
    
    return {
      revenue: Math.floor(grossRevenue),
      expenses: Math.floor(totalExpenses),
      profit: Math.floor(grossRevenue - totalExpenses)
    };
  }

  static fluctuateMarket(currentDemand: number): number {
    const change = (Math.random() * MARKET_VOLATILITY * 2) - MARKET_VOLATILITY; // -0.1 to +0.1
    let newDemand = currentDemand + change;
    // Clamp between 0.5 and 1.5
    return Math.max(0.5, Math.min(1.5, newDemand));
  }
}
