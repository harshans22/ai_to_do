import { eachDayOfInterval, endOfDay, format, startOfDay, subDays } from 'date-fns';
import { motion } from 'framer-motion';
import {
    Award,
    BarChart,
    Calendar,
    CheckCircle,
    Target,
    TrendingUp,
    Zap
} from 'lucide-react';
import React, { useMemo } from 'react';
import { useAppSelector } from '../hooks/redux';
import { getTaskStats } from '../utils/taskUtils';

const Analytics: React.FC = () => {
  const { tasks } = useAppSelector(state => state.tasks);
  const { categories } = useAppSelector(state => state.categories);
  const { user } = useAppSelector(state => state.user);

  const stats = getTaskStats(tasks);

  // Calculate daily completion data for the last 7 days
  const dailyData = useMemo(() => {
    const last7Days = eachDayOfInterval({
      start: subDays(new Date(), 6),
      end: new Date(),
    });

    return last7Days.map(day => {
      const dayStart = startOfDay(day);
      const dayEnd = endOfDay(day);
      
      const completedTasks = tasks.filter(task => 
        task.completed && 
        task.updatedAt >= dayStart && 
        task.updatedAt <= dayEnd
      );

      return {
        date: format(day, 'MMM dd'),
        completed: completedTasks.length,
        xp: completedTasks.reduce((sum, task) => sum + task.xpValue, 0),
      };
    });
  }, [tasks]);

  // Category distribution
  const categoryData = useMemo(() => {
    const categoryCounts = categories.map(category => {
      const categoryTasks = tasks.filter(task => task.category === category.id);
      const completed = categoryTasks.filter(task => task.completed).length;
      
      return {
        ...category,
        total: categoryTasks.length,
        completed,
        pending: categoryTasks.length - completed,
        completionRate: categoryTasks.length > 0 ? Math.round((completed / categoryTasks.length) * 100) : 0,
      };
    }).filter(cat => cat.total > 0);

    return categoryCounts;
  }, [tasks, categories]);

  // Priority distribution
  const priorityData = useMemo(() => {
    const priorities = ['high', 'medium', 'low'] as const;
    return priorities.map(priority => {
      const priorityTasks = tasks.filter(task => task.priority === priority);
      const completed = priorityTasks.filter(task => task.completed).length;
      
      return {
        priority,
        total: priorityTasks.length,
        completed,
        pending: priorityTasks.length - completed,
        completionRate: priorityTasks.length > 0 ? Math.round((completed / priorityTasks.length) * 100) : 0,
      };
    });
  }, [tasks]);

  // Performance metrics
  const performanceMetrics = useMemo(() => {
    const totalXP = tasks.reduce((sum, task) => sum + (task.completed ? task.xpValue : 0), 0);
    const avgXPPerTask = tasks.length > 0 ? Math.round(totalXP / tasks.length) : 0;
    const streak = calculateStreak();
    
    return {
      totalXP,
      avgXPPerTask,
      streak,
      level: user.level,
      tasksThisWeek: tasks.filter(task => {
        const weekAgo = subDays(new Date(), 7);
        return task.createdAt >= weekAgo;
      }).length,
      completedThisWeek: tasks.filter(task => {
        const weekAgo = subDays(new Date(), 7);
        return task.completed && task.updatedAt >= weekAgo;
      }).length,
    };
  }, [tasks, user.level]);

  function calculateStreak(): number {
    // Simple streak calculation - consecutive days with completed tasks
    let streak = 0;
    let currentDate = new Date();
    
    for (let i = 0; i < 30; i++) {
      const dayStart = startOfDay(currentDate);
      const dayEnd = endOfDay(currentDate);
      
      const hasCompletedTasks = tasks.some(task => 
        task.completed && 
        task.updatedAt >= dayStart && 
        task.updatedAt <= dayEnd
      );
      
      if (hasCompletedTasks) {
        streak++;
        currentDate = subDays(currentDate, 1);
      } else {
        break;
      }
    }
    
    return streak;
  }

  const maxCompletions = Math.max(...dailyData.map(d => d.completed), 1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your productivity and progress over time
        </p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Completion Rate
              </p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                {stats.completionRate}%
              </p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Current Streak
              </p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                {performanceMetrics.streak}
              </p>
            </div>
            <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-lg">
              <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total XP
              </p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {performanceMetrics.totalXP}
              </p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-lg">
              <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                This Week
              </p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {performanceMetrics.completedThisWeek}
              </p>
            </div>
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Daily Activity Chart */}
      <motion.div variants={itemVariants} className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Daily Activity (Last 7 Days)
          </h3>
          <BarChart className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-4">
          {dailyData.map((day, index) => (
            <div key={day.date} className="flex items-center space-x-4">
              <div className="w-16 text-sm text-gray-600 dark:text-gray-400">
                {day.date}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {day.completed} tasks
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    (+{day.xp} XP)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(day.completed / maxCompletions) * 100}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Category and Priority Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <motion.div variants={itemVariants} className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Tasks by Category
          </h3>
          <div className="space-y-4">
            {categoryData.map((category) => (
              <div key={category.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{category.icon}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {category.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {category.completed}/{category.total} completed
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {category.completionRate}%
                  </p>
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${category.completionRate}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Priority Distribution */}
        <motion.div variants={itemVariants} className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Tasks by Priority
          </h3>
          <div className="space-y-4">
            {priorityData.map((priority) => {
              const colors = {
                high: 'bg-red-500',
                medium: 'bg-yellow-500',
                low: 'bg-green-500',
              };
              
              return (
                <div key={priority.priority} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${colors[priority.priority]}`} />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white capitalize">
                        {priority.priority} Priority
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {priority.completed}/{priority.total} completed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {priority.completionRate}%
                    </p>
                    <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${colors[priority.priority]}`}
                        style={{ width: `${priority.completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Productivity Insights */}
      <motion.div variants={itemVariants} className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Productivity Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Average XP per Task
            </h4>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {performanceMetrics.avgXPPerTask}
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Target className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Tasks This Week
            </h4>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {performanceMetrics.tasksThisWeek}
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Current Level
            </h4>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {performanceMetrics.level}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div variants={itemVariants} className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Recent Achievements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {user.badges.slice(0, 6).map((badge) => (
            <div
              key={badge.id}
              className="flex items-center space-x-3 p-4 rounded-lg bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20"
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {badge.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Analytics;
