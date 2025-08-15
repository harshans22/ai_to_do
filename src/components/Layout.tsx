import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useAppSelector } from '../hooks/redux';
import Analytics from './Analytics';
import Dashboard from './Dashboard';
import Header from './Header';
import NotificationToast from './NotificationToast';
import Settings from './Settings';
import Sidebar from './Sidebar';
import TaskModal from './TaskModal';
import TasksView from './TasksView';

const Layout: React.FC = () => {
  const { currentView, sidebarOpen } = useAppSelector(state => state.ui);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return <TasksView onAddTask={() => setIsTaskModalOpen(true)} />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onAddTask={currentView === 'tasks' ? () => setIsTaskModalOpen(true) : undefined} />
        
        <main className="flex-1 overflow-auto">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderCurrentView()}
          </motion.div>
        </main>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />

      {/* Notifications */}
      <NotificationToast />
    </div>
  );
};

export default Layout;
