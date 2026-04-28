import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import JobsPage from './pages/JobsPage';
import PipelinePage from './pages/PipelinePage';
import AIAssistantPage from './pages/AIAssistantPage';
import EmailReviewPage from './pages/EmailReviewPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="jobs" element={<JobsPage />} />
        <Route path="pipeline" element={<PipelinePage />} />
        <Route path="assistant" element={<AIAssistantPage />} />
        <Route path="review" element={<EmailReviewPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
