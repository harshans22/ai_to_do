import { motion } from 'framer-motion';
import {
    AlertTriangle,
    Database,
    Download,
    Edit,
    Palette,
    Plus,
    Save,
    Settings as SettingsIcon,
    Shield,
    Sparkles,
    Trash2,
    User
} from 'lucide-react';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { addCategory, deleteCategory, updateCategory } from '../store/categoriesSlice';
import { toggleDarkMode } from '../store/uiSlice';
import {
    resetUserProgress,
    updateUserName,
    updateUserPreferences
} from '../store/userSlice';
import { exportTasks } from '../utils/helpers';

const Settings: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.user);
  const { categories } = useAppSelector(state => state.categories);
  const { tasks } = useAppSelector(state => state.tasks);
  const { darkMode } = useAppSelector(state => state.ui);

  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'categories' | 'data'>('profile');
  const [userName, setUserName] = useState(user.name);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newCategory, setNewCategory] = useState({ name: '', icon: '📝', color: '#3B82F6' });
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: SettingsIcon },
    { id: 'categories', label: 'Categories', icon: Palette },
    { id: 'data', label: 'Data', icon: Database },
  ] as const;

  const handleSaveUserName = () => {
    dispatch(updateUserName(userName));
  };

  const handlePreferenceChange = (key: keyof typeof user.preferences, value: any) => {
    dispatch(updateUserPreferences({ [key]: value }));
  };

  const handleAddCategory = () => {
    if (newCategory.name.trim()) {
      dispatch(addCategory(newCategory));
      setNewCategory({ name: '', icon: '📝', color: '#3B82F6' });
    }
  };

  const handleUpdateCategory = (id: string, updates: any) => {
    dispatch(updateCategory({ id, updates }));
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    dispatch(deleteCategory(id));
  };

  const handleExportData = () => {
    const data = {
      tasks,
      categories,
      user,
      exportDate: new Date().toISOString(),
    };
    exportTasks([data], 'json');
  };

  const handleResetProgress = () => {
    dispatch(resetUserProgress());
    setShowResetConfirm(false);
  };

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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Display Name
              </label>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="input-field flex-1"
                  placeholder="Enter your name"
                />
                <button
                  onClick={handleSaveUserName}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Level {user.level}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {user.xp} XP Total
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {user.badges.length} Badges
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Achievements Unlocked
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Premium
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  All Features Unlocked
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Recent Badges
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user.badges.slice(0, 6).map((badge) => (
                  <div
                    key={badge.id}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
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
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Appearance
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Dark Mode
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Toggle between light and dark themes
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch(toggleDarkMode())}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      darkMode ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        darkMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Notifications
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Browser Notifications
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Receive notifications for task reminders
                    </p>
                  </div>
                  <button
                    onClick={() => handlePreferenceChange('notifications', !user.preferences.notifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      user.preferences.notifications ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        user.preferences.notifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Defaults
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Default Category
                  </label>
                  <select
                    value={user.preferences.defaultCategory}
                    onChange={(e) => handlePreferenceChange('defaultCategory', e.target.value)}
                    className="input-field"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Default Priority
                  </label>
                  <select
                    value={user.preferences.defaultPriority}
                    onChange={(e) => handlePreferenceChange('defaultPriority', e.target.value)}
                    className="input-field"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      case 'categories':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Add New Category
              </h3>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  className="input-field flex-1"
                  placeholder="Category name"
                />
                <input
                  type="text"
                  value={newCategory.icon}
                  onChange={(e) => setNewCategory({ ...newCategory, icon: e.target.value })}
                  className="input-field w-16"
                  placeholder="🏷️"
                />
                <input
                  type="color"
                  value={newCategory.color}
                  onChange={(e) => setNewCategory({ ...newCategory, color: e.target.value })}
                  className="w-12 h-10 rounded-lg border border-gray-300 dark:border-gray-600"
                />
                <button
                  onClick={handleAddCategory}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Existing Categories
              </h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    {editingCategory === category.id ? (
                      <div className="flex items-center space-x-3 flex-1">
                        <input
                          type="text"
                          defaultValue={category.name}
                          className="input-field flex-1"
                          onBlur={(e) => handleUpdateCategory(category.id, { name: e.target.value })}
                        />
                        <input
                          type="text"
                          defaultValue={category.icon}
                          className="input-field w-16"
                          onBlur={(e) => handleUpdateCategory(category.id, { icon: e.target.value })}
                        />
                        <input
                          type="color"
                          defaultValue={category.color}
                          className="w-12 h-10 rounded-lg border border-gray-300 dark:border-gray-600"
                          onBlur={(e) => handleUpdateCategory(category.id, { color: e.target.value })}
                        />
                      </div>
                    ) : (
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{category.icon}</span>
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="font-medium text-gray-900 dark:text-white">
                          {category.name}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setEditingCategory(editingCategory === category.id ? null : category.id)}
                        className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Export Data
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Download all your tasks, categories, and user data as a JSON file.
              </p>
              <button
                onClick={handleExportData}
                className="btn-primary flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Export Data</span>
              </button>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Data Overview
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {tasks.length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total Tasks
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {categories.length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Categories
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {user.badges.length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Badges Earned
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span>Danger Zone</span>
              </h3>
              <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-900/20">
                <p className="text-red-700 dark:text-red-300 mb-4">
                  Reset all progress including XP, level, and badges. This action cannot be undone.
                </p>
                {showResetConfirm ? (
                  <div className="flex space-x-3">
                    <button
                      onClick={handleResetProgress}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      Confirm Reset
                    </button>
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Reset Progress</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6"
    >
      <motion.div variants={itemVariants} className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Customize your TaskMaster experience
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <motion.div variants={itemVariants} className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </motion.div>

        {/* Main Content */}
        <motion.div variants={itemVariants} className="flex-1">
          <div className="card p-6">
            {renderTabContent()}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Settings;
