import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage } from 'zustand/middleware';

/** JSON storage backed by AsyncStorage (works in Expo Go), shared by every persisted store. */
export const zustandStorage = createJSONStorage(() => AsyncStorage);
