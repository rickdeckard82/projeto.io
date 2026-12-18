import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { TwoFactorGate } from './auth/TwoFactorGate';
import { TwoFactorRequiredPage } from './pages/TwoFactorRequiredPage';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { NotesPage } from './pages/NotesPage';
import { LabelsPage } from './pages/LabelsPage';
import { ProjectsListPage } from './pages/ProjectsListPage';
import { ArchivedProjectsPage } from './pages/ArchivedProjectsPage';
import { ProjectDetailLayout } from './pages/ProjectDetailLayout';
import { ProjectBoardPage } from './pages/ProjectBoardPage';
import { ProjectListViewPage } from './pages/ProjectListViewPage';
import { ProjectDocumentsPage } from './pages/ProjectDocumentsPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { ProjectMetricsPage } from './pages/ProjectMetricsPage';
import { DocumentEditorPage } from './pages/DocumentEditorPage';
import { ProjectSettingsPage } from './pages/ProjectSettingsPage';
import { AccountSettingsLayout } from './pages/AccountSettingsLayout';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { SecuritySettingsPage } from './pages/SecuritySettingsPage';
import { UsersAdminPage } from './pages/UsersAdminPage';
import { AuditLogPage } from './pages/AuditLogPage';
import { ApiKeysSettingsPage } from './pages/ApiKeysSettingsPage';
import { AllowedDomainsSettingsPage } from './pages/AllowedDomainsSettingsPage';
import { SmtpSettingsPage } from './pages/SmtpSettingsPage';
import { TelegramSettingsPage } from './pages/TelegramSettingsPage';
import { PushoverSettingsPage } from './pages/PushoverSettingsPage';
import { NotificationSettingsPage } from './pages/NotificationSettingsPage';
import { PrivacySettingsPage } from './pages/PrivacySettingsPage';
import { BackupSettingsPage } from './pages/BackupSettingsPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { MobileTurnstilePage } from './pages/MobileTurnstilePage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/privacidade" element={<PrivacyPolicyPage />} />
      <Route path="/mobile/turnstile" element={<MobileTurnstilePage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/setup-2fa" element={<TwoFactorRequiredPage />} />
        <Route element={<TwoFactorGate />}>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/settings" element={<AccountSettingsLayout />}>
              <Route index element={<Navigate to="profile" replace />} />
              <Route path="profile" element={<ProfileSettingsPage />} />
              <Route path="security" element={<SecuritySettingsPage />} />
              <Route path="api-keys" element={<ApiKeysSettingsPage />} />
              <Route path="notifications" element={<NotificationSettingsPage />} />
              <Route path="users" element={<UsersAdminPage />} />
              <Route path="audit" element={<AuditLogPage />} />
              <Route path="allowed-domains" element={<AllowedDomainsSettingsPage />} />
              <Route path="smtp" element={<SmtpSettingsPage />} />
              <Route path="telegram" element={<TelegramSettingsPage />} />
              <Route path="pushover" element={<PushoverSettingsPage />} />
              <Route path="privacy" element={<PrivacySettingsPage />} />
              <Route path="backup" element={<BackupSettingsPage />} />
            </Route>
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/labels" element={<LabelsPage />} />
            <Route path="/changelog" element={<ChangelogPage />} />
            <Route path="/projects" element={<ProjectsListPage />} />
            <Route path="/projects/archived" element={<ArchivedProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailLayout />}>
              <Route index element={<Navigate to="board" replace />} />
              <Route path="board" element={<ProjectBoardPage />} />
              <Route path="list" element={<ProjectListViewPage />} />
              <Route path="documents" element={<ProjectDocumentsPage />} />
              <Route path="documents/:documentId" element={<DocumentEditorPage />} />
              <Route path="modules/:moduleId" element={<ModuleDetailPage />} />
              <Route path="metrics" element={<ProjectMetricsPage />} />
              <Route path="settings" element={<ProjectSettingsPage />} />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
