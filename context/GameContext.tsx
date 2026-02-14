import React, { createContext, useContext, useReducer, useEffect, useCallback, useState, useRef } from 'react';
import { GameState, BusinessType, Employee } from '../types';
import { GAME_CONFIG } from '../constants';
import { StorageService } from '../services/StorageService';
import { EconomyEngine } from '../services/EconomyEngine';
import { BUSINESSES, UPGRADES } from '../data/businesses';
import { audioService } from '../services/AudioService';
import { useAuth } from './AuthContext';

// Initial State
const initialState: GameState = {
  cash: GAME_CONFIG.STARTING_CASH,
  day: 1,
  reputation: GAME_CONFIG.STARTING_REPUTATION,
  ownedBusinessIds: [],
  upgrades: [],
  employees: [],
  loan: {
    amount: 0,
    interestRate: GAME_CONFIG.LOAN_INTEREST_DAILY,
  },
  history: [],
  marketDemand: 1.0,
  events: [],
  lastSaveTime: Date.now(),
  settings: {
    soundEnabled: true
  }
};

// Actions
type Action =
  | { type: 'LOAD_GAME'; payload: GameState }
  | { type: 'TICK_DAY' }
  | { type: 'BUY_BUSINESS'; payload: string }
  | { type: 'BUY_UPGRADE'; payload: string }
  | { type: 'HIRE_EMPLOYEE'; payload: Employee }
  | { type: 'FIRE_EMPLOYEE'; payload: string }
  | { type: 'TAKE_LOAN'; payload: number }
  | { type: 'PAY_LOAN'; payload: number }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'RESET_GAME' };

const gameReducer = (state: GameState, action: Action): GameState => {
  switch (action.type) {
    case 'LOAD_GAME':
      const loadedState = action.payload;
      
      // SAFETY CHECKS: Ensure arrays exist to prevent map/filter crashes
      if (!loadedState.ownedBusinessIds) loadedState.ownedBusinessIds = [];
      if (!loadedState.employees) loadedState.employees = [];
      if (!loadedState.upgrades) loadedState.upgrades = [];
      if (!loadedState.history) loadedState.history = [];
      
      // Ensure settings exist if loading from old save
      if (!loadedState.settings) {
        loadedState.settings = { soundEnabled: true };
      }
      
      // Migration: Old single business logic
      if (loadedState.ownedBusinessIds.length === 0 && (loadedState as any).businessId) {
         loadedState.ownedBusinessIds = [(loadedState as any).businessId];
      }
      
      // Apply sound setting immediately
      audioService.setEnabled(loadedState.settings.soundEnabled);
      return loadedState;

    case 'RESET_GAME':
      return initialState;

    case 'TOGGLE_SOUND':
      const newSoundState = !state.settings.soundEnabled;
      audioService.setEnabled(newSoundState);
      return {
        ...state,
        settings: {
          ...state.settings,
          soundEnabled: newSoundState
        }
      };

    case 'TICK_DAY': {
      // Core loop logic
      let newState = { ...state };
      newState.day += 1;
      
      // Market fluctuation
      newState.marketDemand = EconomyEngine.fluctuateMarket(newState.marketDemand);

      // Financials - Aggregate all owned businesses
      let totalRevenue = 0;
      let totalExpenses = 0;
      let totalProfit = 0;

      // Ensure array exists before iterating
      const safeOwnedIds = newState.ownedBusinessIds || [];

      if (safeOwnedIds.length > 0) {
        safeOwnedIds.forEach(bizId => {
          const business = BUSINESSES.find(b => b.id === bizId);
          if (business) {
             const stats = EconomyEngine.calculateDailyRevenue(
                newState,
                business,
                UPGRADES,
                newState.employees || []
             );
             totalRevenue += stats.revenue;
             totalExpenses += stats.expenses;
             totalProfit += stats.profit;
          }
        });

        newState.cash += totalProfit;
        
        // History
        const record = {
          day: newState.day,
          revenue: totalRevenue,
          expenses: totalExpenses,
          profit: totalProfit
        };
        
        const safeHistory = newState.history || [];
        newState.history = [record, ...safeHistory].slice(0, GAME_CONFIG.MAX_HISTORY_DAYS);
        
        if (totalProfit > 0) audioService.playCash();
      }

      return newState;
    }

    case 'BUY_BUSINESS': {
      const biz = BUSINESSES.find(b => b.id === action.payload);
      const currentOwned = state.ownedBusinessIds || [];
      
      // Check if already owned
      if (currentOwned.includes(action.payload)) return state;
      
      if (!biz || state.cash < biz.cost) return state;
      
      return {
        ...state,
        cash: state.cash - biz.cost,
        ownedBusinessIds: [...currentOwned, biz.id],
        reputation: Math.min(state.reputation + 0.5, 5), // Boost reputation on new opening
      };
    }

    case 'BUY_UPGRADE': {
      const upg = UPGRADES.find(u => u.id === action.payload);
      const currentUpgrades = state.upgrades || [];
      
      if (!upg || state.cash < upg.cost || currentUpgrades.includes(upg.id)) return state;
      return {
        ...state,
        cash: state.cash - upg.cost,
        upgrades: [...currentUpgrades, upg.id]
      };
    }

    case 'HIRE_EMPLOYEE': {
      const recruitmentCost = action.payload.salary;
      const currentEmployees = state.employees || [];
      
      if (state.cash < recruitmentCost) return state;

      return {
        ...state,
        cash: state.cash - recruitmentCost,
        employees: [...currentEmployees, action.payload]
      };
    }

    case 'FIRE_EMPLOYEE': {
      const currentEmployees = state.employees || [];
      return {
        ...state,
        employees: currentEmployees.filter(e => e.id !== action.payload)
      };
    }

    case 'TAKE_LOAN': {
      return {
        ...state,
        cash: state.cash + action.payload,
        loan: {
          ...state.loan,
          amount: state.loan.amount + action.payload
        }
      };
    }

    case 'PAY_LOAN': {
      const amount = Math.min(state.cash, action.payload, state.loan.amount);
      return {
        ...state,
        cash: state.cash - amount,
        loan: {
          ...state.loan,
          amount: state.loan.amount - amount
        }
      };
    }

    default:
      return state;
  }
};

// Context
interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<Action>;
  resetGame: () => void;
  showNotification: (message: string, type?: 'success' | 'error') => void;
  notification: { message: string, type: 'success' | 'error' } | null;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { user } = useAuth();
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  // Use ref to hold latest state for auto-save interval without resetting the timer on every render
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const showNotification = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
        setNotification(null);
    }, 2500); 
  }, []);

  // Load game on Auth Change (Async)
  useEffect(() => {
    if (user?.uid) {
      StorageService.load(user.uid).then((loaded) => {
        if (loaded) {
          dispatch({ type: 'LOAD_GAME', payload: loaded });
          showNotification("Progress Synced from Cloud");
        } else {
          dispatch({ type: 'RESET_GAME' });
        }
      });
    }
  }, [user?.uid]);

  // Auto-save logic
  useEffect(() => {
    if (!user?.uid) return;
    
    const interval = setInterval(() => {
      StorageService.save(stateRef.current, user.uid);
      // Optional: Don't show notification every 30s to avoid spam, or make it subtle
      // showNotification("Game Saved"); 
    }, GAME_CONFIG.SAVE_INTERVAL_MS);
    
    return () => clearInterval(interval);
  }, [user?.uid]);

  const resetGame = useCallback(() => {
    if (user?.uid) {
      StorageService.reset(user.uid);
    }
  }, [user?.uid]);

  return (
    <GameContext.Provider value={{ state, dispatch, resetGame, showNotification, notification }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
};