import { GameState } from '../types';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

const BASE_KEY = 'minibizsim_v1';
const COLLECTION_NAME = 'users';

export const StorageService = {
  // Circuit breaker: If we hit a fatal API error (like API not enabled), stop trying to prevent spam/lag
  isCloudDisabled: false,

  getKey(userId: string) {
    return `${BASE_KEY}_${userId}`;
  },

  /**
   * Saves game state to both Local Storage (fast) and Firestore (cloud backup).
   */
  async save(state: GameState, userId?: string) {
    if (!userId) return; 

    const dataToSave = {
      ...state,
      lastSaveTime: Date.now()
    };
    const serialized = JSON.stringify(dataToSave);

    // 1. Save locally (Synchronous, fail-safe, always priority)
    try {
      localStorage.setItem(this.getKey(userId), serialized);
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }

    // 2. Save to Cloud (Firestore)
    if (this.isCloudDisabled) return;

    try {
      // Wrap in a timeout to prevent hanging if offline/bad config
      const savePromise = setDoc(doc(db, COLLECTION_NAME, userId), dataToSave, { merge: true });
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Cloud Save Timeout')), 5000));
      
      await Promise.race([savePromise, timeoutPromise]);
      // console.log("Cloud save successful");
    } catch (e: any) {
      // Handle "API Not Enabled" or Permission errors by disabling cloud for this session
      if (e.code === 'permission-denied' || e.message?.includes('Cloud Firestore API') || e.code === 'failed-precondition') {
        console.warn('Disabling Cloud Save due to configuration error:', e.message);
        this.isCloudDisabled = true;
      } else {
        console.warn('Failed to save to Firestore (Offline or Timeout)', e.message);
      }
    }
  },

  /**
   * Loads game state. Prioritizes Cloud data if available, falls back to Local.
   */
  async load(userId?: string): Promise<GameState | null> {
    if (!userId) return null;

    let localData: GameState | null = null;
    let cloudData: GameState | null = null;

    // 1. Try Local Storage first (Fastest)
    try {
      const serialized = localStorage.getItem(this.getKey(userId));
      if (serialized) {
        localData = JSON.parse(serialized) as GameState;
      }
    } catch (e) {
      console.error('Failed to load from localStorage', e);
    }

    // 2. Try Firestore (if enabled)
    if (!this.isCloudDisabled) {
      try {
        const docRef = doc(db, COLLECTION_NAME, userId);
        
        // Race condition: Don't let the app hang on load if cloud is slow/broken
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Cloud Load Timeout')), 2500));
        
        const docSnap = await Promise.race([
          getDoc(docRef),
          timeoutPromise
        ]) as any;

        if (docSnap.exists()) {
          cloudData = docSnap.data() as GameState;
        }
      } catch (e: any) {
        console.warn('Cloud load skipped/failed:', e.message);
        if (e.code === 'permission-denied' || e.message?.includes('Cloud Firestore API')) {
           this.isCloudDisabled = true;
        }
      }
    }

    // 3. Conflict Resolution: Use the one with the most recent timestamp
    if (localData && cloudData) {
      if ((cloudData.lastSaveTime || 0) > (localData.lastSaveTime || 0)) {
        console.log("Using Cloud Save (Newer)");
        return cloudData;
      } else {
         console.log("Using Local Save (Newer)");
         return localData;
      }
    }

    return cloudData || localData;
  },

  async reset(userId?: string) {
    if (!userId) return;
    localStorage.removeItem(this.getKey(userId));
    // Also clear cloud if possible
    if (!this.isCloudDisabled) {
      try {
        await setDoc(doc(db, COLLECTION_NAME, userId), { reset: true }, { merge: false });
      } catch(e) { console.warn("Could not reset cloud"); }
    }
    window.location.reload();
  }
};