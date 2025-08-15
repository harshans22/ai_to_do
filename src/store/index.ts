import { configureStore } from '@reduxjs/toolkit';
import categoriesReducer from './categoriesSlice';
import filterReducer from './filterSlice';
import tasksReducer from './tasksSlice';
import uiReducer from './uiSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    categories: categoriesReducer,
    user: userReducer,
    filter: filterReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['tasks.tasks.*.createdAt', 'tasks.tasks.*.updatedAt', 'tasks.tasks.*.dueDate'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
