import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ResumeBuilder from '../components/ResumeBuilder';

/**
 * This page component serves as a container.
 * It wraps the main ResumeBuilder component (the two-panel editor)
 * with the consistent DashboardLayout (which includes the sidebar).
 */
export default function ResumeBuilderEditorPage() {
  return (
    <DashboardLayout>
      <ResumeBuilder />
    </DashboardLayout>
  );
}
