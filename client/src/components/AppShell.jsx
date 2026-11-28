import { ReadingProfileProvider } from '../context/ReadingProfileContext.jsx';
import Dashboard from './dashboard/Dashboard.jsx';

export default function AppShell({ onExit }) {
  return (
    <ReadingProfileProvider>
      <Dashboard onExit={onExit} />
    </ReadingProfileProvider>
  );
}