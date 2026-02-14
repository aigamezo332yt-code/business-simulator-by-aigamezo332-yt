import { useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { GAME_CONFIG } from '../constants';
import { App as CapacitorApp } from '@capacitor/app';

export const useGameLoop = (active: boolean) => {
  const { dispatch } = useGame();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isActiveRef = useRef(active);

  // Sync ref with prop
  useEffect(() => {
    isActiveRef.current = active;
  }, [active]);

  useEffect(() => {
    const startGameLoop = () => {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        if (isActiveRef.current) {
          dispatch({ type: 'TICK_DAY' });
        }
      }, GAME_CONFIG.TICK_RATE_MS);
    };

    const stopGameLoop = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    // Initialize loop
    if (active) {
      startGameLoop();
    }

    // Handle App State (Background/Foreground)
    const appStateListener = CapacitorApp.addListener('appStateChange', ({ isActive }) => {
      if (!isActive) {
        console.log('App backgrounded - pausing loop');
        stopGameLoop();
      } else {
        console.log('App foregrounded - resuming loop');
        if (isActiveRef.current) {
          startGameLoop();
        }
      }
    });

    return () => {
      stopGameLoop();
      appStateListener.then(handle => handle.remove()).catch(console.error);
    };
  }, [active, dispatch]);
};