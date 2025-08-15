import { useCallback, useState } from 'react';
import { addNotification } from '../store/uiSlice';
import { Task } from '../types';
import { AIService } from '../utils/aiService';
import { useAppDispatch } from './redux';

export const useAI = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const prioritizeTasks = useCallback(async (tasks: Task[]) => {
    setIsLoading(true);
    try {
      const prioritizedTasks = await AIService.prioritizeTasks(tasks);
      dispatch(addNotification({
        type: 'success',
        message: 'Tasks prioritized using AI! 🤖',
      }));
      return prioritizedTasks;
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'Failed to prioritize tasks',
      }));
      return tasks;
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  const getSuggestions = useCallback(async (taskTitle: string) => {
    if (!taskTitle.trim()) return null;

    setIsLoading(true);
    try {
      const [category, dueDate, subtasks] = await Promise.all([
        AIService.suggestCategory(taskTitle),
        AIService.suggestDueDate({ title: taskTitle, priority: 'medium' }),
        AIService.generateSubtasks(taskTitle),
      ]);

      return { category, dueDate, subtasks };
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'Failed to get AI suggestions',
      }));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  const generateSubtasks = useCallback(async (taskTitle: string) => {
    setIsLoading(true);
    try {
      const subtasks = await AIService.generateSubtasks(taskTitle);
      dispatch(addNotification({
        type: 'info',
        message: 'AI generated subtasks for you! ✨',
      }));
      return subtasks;
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'Failed to generate subtasks',
      }));
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  return {
    prioritizeTasks,
    getSuggestions,
    generateSubtasks,
    isLoading,
  };
};
