import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { Category } from '../types';

interface CategoriesState {
  categories: Category[];
}

const defaultCategories: Category[] = [
  { id: '1', name: 'Work', color: '#3B82F6', icon: '💼' },
  { id: '2', name: 'Personal', color: '#10B981', icon: '🏠' },
  { id: '3', name: 'Shopping', color: '#F59E0B', icon: '🛒' },
  { id: '4', name: 'Health', color: '#EF4444', icon: '❤️' },
  { id: '5', name: 'Learning', color: '#8B5CF6', icon: '📚' },
];

const initialState: CategoriesState = {
  categories: defaultCategories,
};

// Helper functions for localStorage
const saveToLocalStorage = (categories: Category[]) => {
  try {
    localStorage.setItem('todoCategories', JSON.stringify(categories));
  } catch (error) {
    console.error('Failed to save categories to localStorage:', error);
  }
};

const loadFromLocalStorage = (): Category[] => {
  try {
    const saved = localStorage.getItem('todoCategories');
    return saved ? JSON.parse(saved) : defaultCategories;
  } catch (error) {
    console.error('Failed to load categories from localStorage:', error);
    return defaultCategories;
  }
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    ...initialState,
    categories: loadFromLocalStorage(),
  },
  reducers: {
    addCategory: (state, action: PayloadAction<Omit<Category, 'id'>>) => {
      const newCategory: Category = {
        ...action.payload,
        id: uuidv4(),
      };
      state.categories.push(newCategory);
      saveToLocalStorage(state.categories);
    },

    updateCategory: (state, action: PayloadAction<{ id: string; updates: Partial<Category> }>) => {
      const { id, updates } = action.payload;
      const categoryIndex = state.categories.findIndex(category => category.id === id);
      if (categoryIndex !== -1) {
        state.categories[categoryIndex] = { ...state.categories[categoryIndex], ...updates };
        saveToLocalStorage(state.categories);
      }
    },

    deleteCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter(category => category.id !== action.payload);
      saveToLocalStorage(state.categories);
    },
  },
});

export const { addCategory, updateCategory, deleteCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
