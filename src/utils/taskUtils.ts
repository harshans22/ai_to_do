import { endOfDay, format, isAfter, isBefore, startOfDay } from 'date-fns';
import { FilterState, Task } from '../types';

export const filterTasks = (tasks: Task[], filter: FilterState): Task[] => {
  return tasks.filter(task => {
    // Status filter
    if (filter.status === 'completed' && !task.completed) return false;
    if (filter.status === 'pending' && task.completed) return false;

    // Priority filter
    if (filter.priority !== 'all' && task.priority !== filter.priority) return false;

    // Category filter
    if (filter.category !== 'all' && task.category !== filter.category) return false;

    // Search filter
    if (filter.search) {
      const searchTerm = filter.search.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(searchTerm);
      const matchesDescription = task.description?.toLowerCase().includes(searchTerm);
      const matchesTags = task.tags.some(tag => tag.toLowerCase().includes(searchTerm));
      
      if (!matchesTitle && !matchesDescription && !matchesTags) return false;
    }

    // Date range filter
    if (filter.dateRange.start && task.dueDate) {
      if (isBefore(task.dueDate, startOfDay(filter.dateRange.start))) return false;
    }
    if (filter.dateRange.end && task.dueDate) {
      if (isAfter(task.dueDate, endOfDay(filter.dateRange.end))) return false;
    }

    return true;
  });
};

export const sortTasks = (tasks: Task[], sortBy: 'dueDate' | 'priority' | 'created' | 'updated' = 'created'): Task[] => {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.getTime() - b.dueDate.getTime();
      
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      
      case 'updated':
        return b.updatedAt.getTime() - a.updatedAt.getTime();
      
      case 'created':
      default:
        return b.createdAt.getTime() - a.createdAt.getTime();
    }
  });
};

export const formatDate = (date: Date): string => {
  return format(date, 'MMM dd, yyyy');
};

export const formatDateTime = (date: Date): string => {
  return format(date, 'MMM dd, yyyy HH:mm');
};

export const getRelativeDate = (date: Date): string => {
  const now = new Date();
  const diffInDays = Math.floor((date.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
  
  if (diffInDays < 0) {
    return `${Math.abs(diffInDays)} day${Math.abs(diffInDays) === 1 ? '' : 's'} ago`;
  } else if (diffInDays === 0) {
    return 'Today';
  } else if (diffInDays === 1) {
    return 'Tomorrow';
  } else {
    return `In ${diffInDays} day${diffInDays === 1 ? '' : 's'}`;
  }
};

export const isOverdue = (dueDate: Date): boolean => {
  return dueDate < new Date() && !isSameDay(dueDate, new Date());
};

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return startOfDay(date1).getTime() === startOfDay(date2).getTime();
};

export const getPriorityColor = (priority: Task['priority']): string => {
  switch (priority) {
    case 'high':
      return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30';
    case 'medium':
      return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30';
    case 'low':
      return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30';
    default:
      return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/30';
  }
};

export const getCompletionPercentage = (tasks: Task[]): number => {
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter(task => task.completed).length;
  return Math.round((completedTasks / tasks.length) * 100);
};

export const getTaskStats = (tasks: Task[]) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(task => 
    task.dueDate && isOverdue(task.dueDate) && !task.completed
  ).length;
  
  const byPriority = {
    high: tasks.filter(task => task.priority === 'high' && !task.completed).length,
    medium: tasks.filter(task => task.priority === 'medium' && !task.completed).length,
    low: tasks.filter(task => task.priority === 'low' && !task.completed).length,
  };

  return {
    total,
    completed,
    pending,
    overdue,
    byPriority,
    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
};
