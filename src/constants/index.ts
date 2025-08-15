export const PRIORITY_COLORS = {
  high: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-600 dark:text-red-400',
    border: 'border-red-200 dark:border-red-800',
  },
  medium: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    text: 'text-yellow-600 dark:text-yellow-400',
    border: 'border-yellow-200 dark:border-yellow-800',
  },
  low: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-600 dark:text-green-400',
    border: 'border-green-200 dark:border-green-800',
  },
};

export const XP_VALUES = {
  low: 10,
  medium: 20,
  high: 30,
  subtask: 5,
};

export const BADGE_THRESHOLDS = {
  firstTask: 1,
  productiveDay: 10,
  streakMaster: 7,
  taskMaster: 100,
  speedster: 50, // tasks in one day
  perfectWeek: 7, // 7 days streak
};

export const LEVEL_XP_REQUIREMENT = 100;

export const DEFAULT_CATEGORIES = [
  { id: '1', name: 'Work', color: '#3B82F6', icon: '💼' },
  { id: '2', name: 'Personal', color: '#10B981', icon: '🏠' },
  { id: '3', name: 'Shopping', color: '#F59E0B', icon: '🛒' },
  { id: '4', name: 'Health', color: '#EF4444', icon: '❤️' },
  { id: '5', name: 'Learning', color: '#8B5CF6', icon: '📚' },
];

export const NOTIFICATION_MESSAGES = {
  taskCreated: 'Task created successfully! 🎯',
  taskUpdated: 'Task updated successfully! ✏️',
  taskDeleted: 'Task deleted! 🗑️',
  taskCompleted: 'Task completed! Great job! 🎉',
  levelUp: (level: number) => `🎊 Level Up! You've reached level ${level}!`,
  badgeUnlocked: (name: string) => `🏆 Badge Unlocked: ${name}!`,
  streakUpdate: (days: number) => `🔥 ${days} day streak! Keep it up!`,
  xpEarned: (xp: number) => `+${xp} XP earned! 💫`,
};

export const AI_PROMPTS = {
  categoryDetection: {
    work: ['work', 'meeting', 'project', 'deadline', 'presentation', 'email', 'call', 'report'],
    personal: ['home', 'family', 'personal', 'self', 'life', 'relationship', 'hobby'],
    shopping: ['buy', 'shop', 'purchase', 'order', 'grocery', 'store', 'market'],
    health: ['health', 'doctor', 'exercise', 'gym', 'medicine', 'medical', 'fitness'],
    learning: ['learn', 'study', 'course', 'book', 'education', 'skill', 'training'],
  },
  subtaskTemplates: {
    project: [
      'Plan project structure',
      'Research requirements',
      'Create timeline',
      'Assign responsibilities',
      'Review and finalize'
    ],
    presentation: [
      'Outline key points',
      'Create slides',
      'Prepare speaker notes',
      'Practice delivery',
      'Prepare for Q&A'
    ],
    travel: [
      'Research destination',
      'Book accommodations',
      'Plan itinerary',
      'Pack essentials',
      'Confirm reservations'
    ],
  },
};

export const ANIMATION_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  },
  slideUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  },
  slideIn: {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 }
  },
  scale: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 }
  },
  stagger: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
};
