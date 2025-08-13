import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { MeetingNotes } from './components/MeetingNotes';
import { TaskManager } from './components/TaskManager';
import { CodeReview } from './components/CodeReview';
import { Analytics } from './components/Analytics';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'meetings':
        return <MeetingNotes />;
      case 'tasks':
        return <TaskManager />;
      case 'code-review':
        return <CodeReview />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 overflow-hidden">
        {renderActiveView()}
      </main>
    </div>
  );
}