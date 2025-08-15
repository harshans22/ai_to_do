import { AnimatePresence, motion } from 'framer-motion';
import {
    AlertCircle,
    Calendar,
    Loader2,
    Plus,
    Sparkles,
    Tag,
    Trash2,
    X
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { addTask, updateTask } from '../store/tasksSlice';
import { addNotification } from '../store/uiSlice';
import { Priority, Task } from '../types';
import { AIService } from '../utils/aiService';
import { validateTaskTitle } from '../utils/helpers';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, task }) => {
  const dispatch = useAppDispatch();
  const { categories } = useAppSelector(state => state.categories);
  const { user } = useAppSelector(state => state.user);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as Priority,
    category: user.preferences.defaultCategory,
    dueDate: null as Date | null,
    tags: [] as string[],
    subtasks: [] as string[],
  });

  const [newTag, setNewTag] = useState('');
  const [newSubtask, setNewSubtask] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState({
    category: '',
    dueDate: null as Date | null,
    subtasks: [] as string[],
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        category: task.category,
        dueDate: task.dueDate || null,
        tags: task.tags,
        subtasks: task.subtasks.map(st => st.title),
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: user.preferences.defaultPriority,
        category: user.preferences.defaultCategory,
        dueDate: null,
        tags: [],
        subtasks: [],
      });
    }
    setErrors({});
  }, [task, user.preferences, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const titleValidation = validateTaskTitle(formData.title);
    if (!titleValidation.isValid) {
      setErrors({ title: titleValidation.error || 'Invalid title' });
      return;
    }

    setIsLoading(true);

    try {
      const taskData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        category: formData.category,
        dueDate: formData.dueDate || undefined,
        tags: formData.tags,
        completed: false,
        subtasks: formData.subtasks.map(title => ({
          title: title.trim(),
          completed: false,
        })),
      };

      if (task) {
        const updates = {
          title: taskData.title,
          description: taskData.description,
          priority: taskData.priority,
          category: taskData.category,
          dueDate: taskData.dueDate,
          tags: taskData.tags,
        };
        dispatch(updateTask({ id: task.id, updates }));
        
        // Handle subtasks separately if they changed
        // For now, we'll keep the existing implementation simple
        
        dispatch(addNotification({
          type: 'success',
          message: 'Task updated successfully!',
        }));
      } else {
        dispatch(addTask(taskData));
        dispatch(addNotification({
          type: 'success',
          message: 'Task created successfully!',
        }));
      }

      onClose();
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'Failed to save task. Please try again.',
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const getAISuggestions = async () => {
    if (!formData.title.trim()) return;

    setIsLoading(true);
    try {
      const [suggestedCategory, suggestedDueDate, suggestedSubtasks] = await Promise.all([
        AIService.suggestCategory(formData.title),
        AIService.suggestDueDate({ 
          title: formData.title, 
          priority: formData.priority,
          dueDate: formData.dueDate || undefined 
        }),
        AIService.generateSubtasks(formData.title),
      ]);

      setAiSuggestions({
        category: suggestedCategory,
        dueDate: suggestedDueDate,
        subtasks: suggestedSubtasks,
      });

      dispatch(addNotification({
        type: 'info',
        message: 'AI suggestions generated!',
      }));
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'Failed to get AI suggestions.',
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const applySuggestion = (type: 'category' | 'dueDate' | 'subtasks') => {
    switch (type) {
      case 'category':
        setFormData(prev => ({ ...prev, category: aiSuggestions.category }));
        break;
      case 'dueDate':
        setFormData(prev => ({ ...prev, dueDate: aiSuggestions.dueDate }));
        break;
      case 'subtasks':
        setFormData(prev => ({ ...prev, subtasks: [...prev.subtasks, ...aiSuggestions.subtasks] }));
        break;
    }
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const addSubtask = () => {
    if (newSubtask.trim()) {
      setFormData(prev => ({
        ...prev,
        subtasks: [...prev.subtasks, newSubtask.trim()]
      }));
      setNewSubtask('');
    }
  };

  const removeSubtask = (index: number) => {
    setFormData(prev => ({
      ...prev,
      subtasks: prev.subtasks.filter((_, i) => i !== index)
    }));
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30';
      case 'low': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={onClose}
          />
          
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {task ? 'Edit Task' : 'Create New Task'}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Task Title *
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="input-field flex-1"
                    placeholder="What needs to be done?"
                    required
                  />
                  <button
                    type="button"
                    onClick={getAISuggestions}
                    disabled={!formData.title.trim() || isLoading}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span>AI</span>
                  </button>
                </div>
                {errors.title && (
                  <div className="flex items-center space-x-2 mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.title}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="input-field"
                  rows={3}
                  placeholder="Add more details..."
                />
              </div>

              {/* Priority and Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as Priority }))}
                    className="input-field"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <div className="flex space-x-2">
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      className="input-field flex-1"
                    >
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.icon} {category.name}
                        </option>
                      ))}
                    </select>
                    {aiSuggestions.category && aiSuggestions.category !== formData.category && (
                      <button
                        type="button"
                        onClick={() => applySuggestion('category')}
                        className="px-3 py-2 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                      >
                        Use AI
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Due Date
                </label>
                <div className="flex space-x-2">
                  <div className="flex-1 relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <DatePicker
                      selected={formData.dueDate}
                      onChange={(date) => setFormData(prev => ({ ...prev, dueDate: date }))}
                      className="input-field pl-10"
                      placeholderText="Select due date"
                      dateFormat="MMM dd, yyyy"
                      minDate={new Date()}
                    />
                  </div>
                  {aiSuggestions.dueDate && (
                    <button
                      type="button"
                      onClick={() => applySuggestion('dueDate')}
                      className="px-3 py-2 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                    >
                      Use AI
                    </button>
                  )}
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 rounded-full text-sm"
                    >
                      <Tag className="w-3 h-3" />
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:text-primary-900 dark:hover:text-primary-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    className="input-field flex-1"
                    placeholder="Add a tag..."
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="btn-secondary"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Subtasks */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Subtasks
                  </label>
                  {aiSuggestions.subtasks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => applySuggestion('subtasks')}
                      className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                    >
                      Use AI suggestions
                    </button>
                  )}
                </div>
                <div className="space-y-2 mb-2">
                  {formData.subtasks.map((subtask, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={subtask}
                        onChange={(e) => {
                          const newSubtasks = [...formData.subtasks];
                          newSubtasks[index] = e.target.value;
                          setFormData(prev => ({ ...prev, subtasks: newSubtasks }));
                        }}
                        className="input-field flex-1"
                      />
                      <button
                        type="button"
                        onClick={() => removeSubtask(index)}
                        className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newSubtask}
                    onChange={(e) => setNewSubtask(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSubtask())}
                    className="input-field flex-1"
                    placeholder="Add a subtask..."
                  />
                  <button
                    type="button"
                    onClick={addSubtask}
                    className="btn-secondary"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary flex-1 flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span>{task ? 'Update Task' : 'Create Task'}</span>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TaskModal;
