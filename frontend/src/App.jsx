import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/layout/ProtectedRoute'
import AppShell from './components/layout/AppShell'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import DashboardPage from './pages/DashboardPage'
import JobScannerPage from './pages/JobScannerPage'
import MessageScannerPage from './pages/MessageScannerPage'
import EmailScannerPage from './pages/EmailScannerPage'
import CompanyAnalyzerPage from './pages/CompanyAnalyzerPage'
import ScholarshipScannerPage from './pages/ScholarshipScannerPage'
import UrlScannerPage from './pages/UrlScannerPage'
import ReportsPage from './pages/ReportsPage'
import SettingsPage from './pages/SettingsPage'
import ProfilePage from './pages/ProfilePage'
import CommunityReportsPage from './pages/CommunityReportsPage'
import ChatAssistantPage from './pages/ChatAssistantPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="scanner/job" element={<JobScannerPage />} />
        <Route path="scanner/message" element={<MessageScannerPage />} />
        <Route path="scanner/email" element={<EmailScannerPage />} />
        <Route path="scanner/company" element={<CompanyAnalyzerPage />} />
        <Route path="scanner/scholarship" element={<ScholarshipScannerPage />} />
        <Route path="scanner/url" element={<UrlScannerPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="community" element={<CommunityReportsPage />} />
        <Route path="assistant" element={<ChatAssistantPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  )
}
