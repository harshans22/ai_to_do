import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Badge, User } from '../types';

interface UserState {
  user: User;
}

const defaultBadges: Badge[] = [
  {
    id: '1',
    name: 'First Task',
    description: 'Complete your first task',
    icon: '🌟',
    unlockedAt: new Date(),
  },
  {
    id: '2',
    name: 'Productive Day',
    description: 'Complete 10 tasks in a single day',
    icon: '⚡',
    unlockedAt: new Date(),
  },
  {
    id: '3',
    name: 'Streak Master',
    description: 'Complete tasks for 7 consecutive days',
    icon: '🔥',
    unlockedAt: new Date(),
  },
];

const initialUser: User = {
  id: '1',
  name: 'User',
  xp: 0,
  level: 1,
  badges: [],
  preferences: {
    darkMode: false,
    notifications: true,
    defaultCategory: '1',
    defaultPriority: 'medium',
  },
};

const initialState: UserState = {
  user: initialUser,
};

// Helper functions for localStorage
const saveToLocalStorage = (user: User) => {
  try {
    localStorage.setItem('todoUser', JSON.stringify(user));
  } catch (error) {
    console.error('Failed to save user to localStorage:', error);
  }
};

const loadFromLocalStorage = (): User => {
  try {
    const saved = localStorage.getItem('todoUser');
    if (saved) {
      const user = JSON.parse(saved);
      return {
        ...user,
        badges: user.badges?.map((badge: any) => ({
          ...badge,
          unlockedAt: new Date(badge.unlockedAt),
        })) || [],
      };
    }
  } catch (error) {
    console.error('Failed to load user from localStorage:', error);
  }
  return initialUser;
};

// Helper function to calculate level from XP
const calculateLevel = (xp: number): number => {
  return Math.floor(xp / 100) + 1;
};

const userSlice = createSlice({
  name: 'user',
  initialState: {
    ...initialState,
    user: loadFromLocalStorage(),
  },
  reducers: {
    addXP: (state, action: PayloadAction<number>) => {
      state.user.xp += action.payload;
      const newLevel = calculateLevel(state.user.xp);
      if (newLevel > state.user.level) {
        state.user.level = newLevel;
        // Could trigger level up notification here
      }
      saveToLocalStorage(state.user);
    },

    unlockBadge: (state, action: PayloadAction<Omit<Badge, 'unlockedAt'>>) => {
      const existingBadge = state.user.badges.find(badge => badge.id === action.payload.id);
      if (!existingBadge) {
        const newBadge: Badge = {
          ...action.payload,
          unlockedAt: new Date(),
        };
        state.user.badges.push(newBadge);
        saveToLocalStorage(state.user);
      }
    },

    updateUserPreferences: (state, action: PayloadAction<Partial<User['preferences']>>) => {
      state.user.preferences = { ...state.user.preferences, ...action.payload };
      saveToLocalStorage(state.user);
    },

    updateUserName: (state, action: PayloadAction<string>) => {
      state.user.name = action.payload;
      saveToLocalStorage(state.user);
    },

    resetUserProgress: (state) => {
      state.user = { ...initialUser, preferences: state.user.preferences };
      saveToLocalStorage(state.user);
    },
  },
});

export const {
  addXP,
  unlockBadge,
  updateUserPreferences,
  updateUserName,
  resetUserProgress,
} = userSlice.actions;

export default userSlice.reducer;
