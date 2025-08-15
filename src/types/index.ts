export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  subtasks: SubTask[];
  tags: string[];
  xpValue: number;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface User {
  id: string;
  name: string;
  xp: number;
  level: number;
  badges: Badge[];
  preferences: UserPreferences;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface UserPreferences {
  darkMode: boolean;
  notifications: boolean;
  defaultCategory: string;
  defaultPriority: 'low' | 'medium' | 'high';
}

export interface FilterState {
  status: 'all' | 'completed' | 'pending';
  priority: 'all' | 'low' | 'medium' | 'high';
  category: string;
  search: string;
  dateRange: {
    start?: Date;
    end?: Date;
  };
}

export interface AppState {
  tasks: Task[];
  categories: Category[];
  user: User;
  filter: FilterState;
  ui: {
    currentView: 'dashboard' | 'tasks' | 'analytics' | 'settings';
    darkMode: boolean;
    sidebarOpen: boolean;
    loading: boolean;
  };
}

export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'all' | 'completed' | 'pending';
