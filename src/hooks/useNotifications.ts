import { addNotification } from '../store/uiSlice';
import { Task } from '../types';
import { scheduleTaskReminder } from '../utils/helpers';
import { useAppDispatch } from './redux';

export const useNotifications = () => {
  const dispatch = useAppDispatch();

  const showTaskCompletionNotification = (task: Task) => {
    const messages = [
      `🎉 Great job! "${task.title}" completed!`,
      `✅ Task "${task.title}" is done! You earned ${task.xpValue} XP!`,
      `🌟 Awesome! "${task.title}" completed successfully!`,
      `💪 Well done! "${task.title}" is finished!`,
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    dispatch(addNotification({
      type: 'success',
      message: randomMessage,
    }));
  };

  const showTaskReminderNotification = (task: Task) => {
    dispatch(addNotification({
      type: 'info',
      message: `⏰ Reminder: "${task.title}" is due ${task.dueDate ? 'today' : 'soon'}!`,
    }));
  };

  const showLevelUpNotification = (newLevel: number) => {
    dispatch(addNotification({
      type: 'success',
      message: `🎊 Level Up! You've reached level ${newLevel}!`,
    }));
  };

  const showBadgeUnlockedNotification = (badgeName: string) => {
    dispatch(addNotification({
      type: 'success',
      message: `🏆 Badge Unlocked: ${badgeName}!`,
    }));
  };

  const scheduleReminders = (tasks: Task[]) => {
    tasks.forEach(task => {
      if (task.dueDate && !task.completed) {
        scheduleTaskReminder(task.title, task.dueDate);
      }
    });
  };

  return {
    showTaskCompletionNotification,
    showTaskReminderNotification,
    showLevelUpNotification,
    showBadgeUnlockedNotification,
    scheduleReminders,
  };
};
