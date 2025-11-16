import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserLayout } from './components/userLayout';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentJobs } from './pages/student/StudentJobs';
import { StudentApplications } from './pages/student/StudentApplications';
import { StudentProfile } from './pages/student/StudentProfile';
import { StudentAnnouncements } from './pages/student/StudentAnnouncements';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to student section */}
        <Route path="/" element={<Navigate to="/student" replace />} />

        {/* Student Routes wrapped in layout under /student */}
        <Route path="/student" element={<UserLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="jobs" element={<StudentJobs />} />
          <Route path="applications" element={<StudentApplications />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="announcements" element={<StudentAnnouncements />} />
        </Route>

        {/* Catch-all route for unmatched paths */}
        <Route path="*" element={<Navigate to="/student" replace />} />
      </Routes>
      <Toaster position="top-right" />
    </BrowserRouter>
  );
}