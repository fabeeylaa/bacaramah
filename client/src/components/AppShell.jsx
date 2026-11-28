import { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Library from './Library.jsx';
import Dashboard from './Dashboard.jsx';
import Reader from './Reader.jsx';

export default function AppShell({ onExit }) {
  const [view, setView] = useState('dashboard');

  return (
    <div className="min-h-[100dvh] bg-brand-surface text-brand-text font-sans antialiased flex flex-col">
      <Header onExit={onExit} />
      <div className="flex flex-1">
        <Sidebar onViewChange={setView} currentView={view} onExit={onExit} />
        <main className="flex-1 overflow-y-auto bg-brand-surface min-h-[calc(100dvh-64px)]">
          {view === 'dashboard' && <Dashboard />}
          {view === 'library' && <Library />}
          {view === 'reader' && <Reader />}
        </main>
      </div>
      <Footer />
    </div>
  );
}