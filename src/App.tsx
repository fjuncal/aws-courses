/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Auth from './components/Auth';
import SetupRequired from './components/SetupRequired';
import UpdatePassword from './components/UpdatePassword';
import VerifyEmail from './components/VerifyEmail';
import CourseSelection from './components/CourseSelection';

function AppContent() {
  const { user, loading, isConfigured, isRecovering, clearRecovery } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  if (!isConfigured) {
    return <SetupRequired />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (isRecovering) {
    return <UpdatePassword onComplete={clearRecovery} />;
  }

  if (!user) {
    return <Auth />;
  }

  if (user.user_metadata?.custom_verified === false) {
    return <VerifyEmail />;
  }

  if (!selectedCourse) {
    return <CourseSelection onSelectCourse={setSelectedCourse} />;
  }

  return <Layout onBackToCourses={() => setSelectedCourse(null)} />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
