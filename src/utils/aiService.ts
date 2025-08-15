import { Task } from '../types';

// Mock AI service for task prioritization
export class AIService {
  static async prioritizeTasks(tasks: Task[]): Promise<Task[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock AI logic for prioritization
    return tasks.sort((a, b) => {
      // Priority weight
      const priorityWeight = { high: 3, medium: 2, low: 1 };
      
      // Due date urgency (closer dates get higher priority)
      const now = new Date().getTime();
      const aUrgency = a.dueDate ? Math.max(0, 7 - Math.floor((a.dueDate.getTime() - now) / (24 * 60 * 60 * 1000))) : 0;
      const bUrgency = b.dueDate ? Math.max(0, 7 - Math.floor((b.dueDate.getTime() - now) / (24 * 60 * 60 * 1000))) : 0;
      
      // Completion status (incomplete tasks first)
      const aCompletion = a.completed ? 0 : 1;
      const bCompletion = b.completed ? 0 : 1;
      
      // Calculate scores
      const aScore = (priorityWeight[a.priority] * 10) + (aUrgency * 5) + (aCompletion * 20);
      const bScore = (priorityWeight[b.priority] * 10) + (bUrgency * 5) + (bCompletion * 20);
      
      return bScore - aScore;
    });
  }

  static async suggestDueDate(task: Partial<Task>): Promise<Date | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock AI logic for due date suggestion
    const now = new Date();
    const priority = task.priority || 'medium';
    
    switch (priority) {
      case 'high':
        return new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000); // 2 days
      case 'medium':
        return new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000); // 5 days
      case 'low':
        return new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000); // 10 days
      default:
        return null;
    }
  }

  static async suggestCategory(taskTitle: string): Promise<string> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Mock AI logic for category suggestion
    const title = taskTitle.toLowerCase();
    
    if (title.includes('work') || title.includes('meeting') || title.includes('project')) {
      return '1'; // Work
    } else if (title.includes('buy') || title.includes('shop') || title.includes('purchase')) {
      return '3'; // Shopping
    } else if (title.includes('exercise') || title.includes('health') || title.includes('doctor')) {
      return '4'; // Health
    } else if (title.includes('learn') || title.includes('study') || title.includes('course')) {
      return '5'; // Learning
    } else {
      return '2'; // Personal
    }
  }

  static async generateSubtasks(taskTitle: string): Promise<string[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock AI logic for subtask generation
    const title = taskTitle.toLowerCase();
    
    if (title.includes('project')) {
      return [
        'Plan project structure',
        'Research requirements',
        'Create timeline',
        'Assign responsibilities',
        'Review and finalize'
      ];
    } else if (title.includes('presentation')) {
      return [
        'Outline key points',
        'Create slides',
        'Prepare speaker notes',
        'Practice delivery',
        'Prepare for Q&A'
      ];
    } else if (title.includes('trip') || title.includes('travel')) {
      return [
        'Research destination',
        'Book accommodations',
        'Plan itinerary',
        'Pack essentials',
        'Confirm reservations'
      ];
    } else if (title.includes('meal') || title.includes('cook')) {
      return [
        'Plan menu',
        'Make shopping list',
        'Buy ingredients',
        'Prep ingredients',
        'Cook and serve'
      ];
    } else {
      return [
        'Break down into smaller steps',
        'Gather necessary resources',
        'Execute main task',
        'Review and complete'
      ];
    }
  }
}
