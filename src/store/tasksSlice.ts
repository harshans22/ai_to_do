import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { SubTask, Task } from '../types';

interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
};

// Helper function to calculate XP based on priority and subtasks
const calculateXP = (priority: Task['priority'], subtaskCount: number): number => {
  const baseXP = { low: 10, medium: 20, high: 30 };
  return baseXP[priority] + (subtaskCount * 5);
};

// Helper function to save to localStorage
const saveToLocalStorage = (tasks: Task[]) => {
  try {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error);
  }
};

// Helper function to load from localStorage
const loadFromLocalStorage = (): Task[] => {
  try {
    const saved = localStorage.getItem('todoTasks');
    if (saved) {
      const tasks = JSON.parse(saved);
      return tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt),
        dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
        subtasks: task.subtasks?.map((subtask: any) => ({
          ...subtask,
          createdAt: new Date(subtask.createdAt),
        })) || [],
      }));
    }
  } catch (error) {
    console.error('Failed to load tasks from localStorage:', error);
  }
  return [];
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    ...initialState,
    tasks: loadFromLocalStorage(),
  },
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'xpValue' | 'subtasks'> & { subtasks?: Array<{ title: string; completed: boolean }> }>) => {
      const newTask: Task = {
        ...action.payload,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
        xpValue: calculateXP(action.payload.priority, action.payload.subtasks?.length || 0),
        subtasks: action.payload.subtasks?.map(st => ({
          id: uuidv4(),
          title: st.title,
          completed: st.completed,
          createdAt: new Date(),
        })) || [],
      };
      state.tasks.push(newTask);
      saveToLocalStorage(state.tasks);
    },

    updateTask: (state, action: PayloadAction<{ id: string; updates: Partial<Task> }>) => {
      const { id, updates } = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        const updatedTask = {
          ...state.tasks[taskIndex],
          ...updates,
          updatedAt: new Date(),
        };
        updatedTask.xpValue = calculateXP(updatedTask.priority, updatedTask.subtasks?.length || 0);
        state.tasks[taskIndex] = updatedTask;
        saveToLocalStorage(state.tasks);
      }
    },

    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
      saveToLocalStorage(state.tasks);
    },

    toggleTaskCompletion: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        task.updatedAt = new Date();
        saveToLocalStorage(state.tasks);
      }
    },

    reorderTasks: (state, action: PayloadAction<{ sourceIndex: number; destinationIndex: number }>) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const [removed] = state.tasks.splice(sourceIndex, 1);
      state.tasks.splice(destinationIndex, 0, removed);
      saveToLocalStorage(state.tasks);
    },

    addSubtask: (state, action: PayloadAction<{ taskId: string; subtask: Omit<SubTask, 'id' | 'createdAt'> }>) => {
      const { taskId, subtask } = action.payload;
      const task = state.tasks.find(task => task.id === taskId);
      if (task) {
        const newSubtask: SubTask = {
          ...subtask,
          id: uuidv4(),
          createdAt: new Date(),
        };
        task.subtasks.push(newSubtask);
        task.updatedAt = new Date();
        task.xpValue = calculateXP(task.priority, task.subtasks.length);
        saveToLocalStorage(state.tasks);
      }
    },

    updateSubtask: (state, action: PayloadAction<{ taskId: string; subtaskId: string; updates: Partial<SubTask> }>) => {
      const { taskId, subtaskId, updates } = action.payload;
      const task = state.tasks.find(task => task.id === taskId);
      if (task) {
        const subtaskIndex = task.subtasks.findIndex(subtask => subtask.id === subtaskId);
        if (subtaskIndex !== -1) {
          task.subtasks[subtaskIndex] = { ...task.subtasks[subtaskIndex], ...updates };
          task.updatedAt = new Date();
          saveToLocalStorage(state.tasks);
        }
      }
    },

    deleteSubtask: (state, action: PayloadAction<{ taskId: string; subtaskId: string }>) => {
      const { taskId, subtaskId } = action.payload;
      const task = state.tasks.find(task => task.id === taskId);
      if (task) {
        task.subtasks = task.subtasks.filter(subtask => subtask.id !== subtaskId);
        task.updatedAt = new Date();
        task.xpValue = calculateXP(task.priority, task.subtasks.length);
        saveToLocalStorage(state.tasks);
      }
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
  reorderTasks,
  addSubtask,
  updateSubtask,
  deleteSubtask,
  setLoading,
  setError,
} = tasksSlice.actions;

export default tasksSlice.reducer;
