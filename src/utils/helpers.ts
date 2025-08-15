// Notification utilities
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const showNotification = (title: string, options?: NotificationOptions) => {
  if (Notification.permission === 'granted') {
    const notification = new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      ...options,
    });

    // Auto-close notification after 5 seconds
    setTimeout(() => {
      notification.close();
    }, 5000);

    return notification;
  }
};

export const scheduleTaskReminder = (taskTitle: string, dueDate: Date) => {
  const now = new Date().getTime();
  const reminderTime = dueDate.getTime() - (24 * 60 * 60 * 1000); // 1 day before
  
  if (reminderTime > now) {
    setTimeout(() => {
      showNotification('Task Reminder', {
        body: `Don't forget: ${taskTitle} is due tomorrow!`,
        tag: `reminder-${taskTitle}`,
      });
    }, reminderTime - now);
  }
};

// Local storage utilities
export const saveToStorage = (key: string, data: any): boolean => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Failed to save ${key} to localStorage:`, error);
    return false;
  }
};

export const loadFromStorage = <T>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Failed to load ${key} from localStorage:`, error);
    return fallback;
  }
};

// Validation utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateTaskTitle = (title: string): { isValid: boolean; error?: string } => {
  if (!title.trim()) {
    return { isValid: false, error: 'Task title is required' };
  }
  if (title.length > 200) {
    return { isValid: false, error: 'Task title must be less than 200 characters' };
  }
  return { isValid: true };
};

// Animation utilities
export const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const slideInVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 }
};

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Theme utilities
export const applyTheme = (isDark: boolean) => {
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

// Export utilities
export const exportTasks = (tasks: any[], format: 'json' | 'csv' = 'json') => {
  if (format === 'json') {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    downloadFile(dataBlob, 'tasks.json');
  } else if (format === 'csv') {
    const csvContent = convertToCSV(tasks);
    const dataBlob = new Blob([csvContent], { type: 'text/csv' });
    downloadFile(dataBlob, 'tasks.csv');
  }
};

const convertToCSV = (tasks: any[]): string => {
  const headers = ['Title', 'Description', 'Priority', 'Category', 'Completed', 'Due Date', 'Created At'];
  const csvRows = [headers.join(',')];

  tasks.forEach(task => {
    const row = [
      `"${task.title}"`,
      `"${task.description || ''}"`,
      task.priority,
      task.category,
      task.completed,
      task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
      new Date(task.createdAt).toISOString().split('T')[0]
    ];
    csvRows.push(row.join(','));
  });

  return csvRows.join('\n');
};

const downloadFile = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
