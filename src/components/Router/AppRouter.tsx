import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoginPage from '../Auth/LoginPage';
import DashboardLayout from '../Layout/DashboardLayout';
import Dashboard from '../Pages/Dashboard';
import Students from '../Pages/Students';
import Courses from '../Pages/Courses';
import Departments from '../Pages/Departments';
import Faculty from '../Pages/Faculty';
import Attendance from '../Pages/Attendance';
import Timetable from '../Pages/Timetable';
import Enrollment from '../Pages/Enrollment';
import Fees from '../Pages/Fees';
import Accounting from '../Pages/Accounting';
import Library from '../Pages/Library';
import Hostel from '../Pages/Hostel';
import Notifications from '../Pages/Notifications';
import Reports from '../Pages/Reports';
import AuditLogs from '../Pages/AuditLogs';
import Settings from '../Pages/Settings';
import ProtectedRoute from './ProtectedRoute';

export default function AppRouter() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/students" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'faculty']}>
            <Students />
          </ProtectedRoute>
        } />
        
        <Route path="/courses" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'faculty']}>
            <Courses />
          </ProtectedRoute>
        } />
        
        <Route path="/departments" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar']}>
            <Departments />
          </ProtectedRoute>
        } />
        
        <Route path="/faculty" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar']}>
            <Faculty />
          </ProtectedRoute>
        } />
        
        <Route path="/attendance" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'faculty', 'student']}>
            <Attendance />
          </ProtectedRoute>
        } />
        
        <Route path="/timetable" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'faculty', 'student']}>
            <Timetable />
          </ProtectedRoute>
        } />
        
        <Route path="/enrollment" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'student']}>
            <Enrollment />
          </ProtectedRoute>
        } />
        
        <Route path="/fees" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'accountant', 'student']}>
            <Fees />
          </ProtectedRoute>
        } />
        
        <Route path="/accounting" element={
          <ProtectedRoute allowedRoles={['admin', 'accountant']}>
            <Accounting />
          </ProtectedRoute>
        } />
        
        <Route path="/library" element={
          <ProtectedRoute allowedRoles={['admin', 'faculty', 'student']}>
            <Library />
          </ProtectedRoute>
        } />
        
        <Route path="/hostel" element={
          <ProtectedRoute allowedRoles={['admin', 'student']}>
            <Hostel />
          </ProtectedRoute>
        } />
        
        <Route path="/notifications" element={<Notifications />} />
        
        <Route path="/reports" element={
          <ProtectedRoute allowedRoles={['admin', 'registrar', 'accountant']}>
            <Reports />
          </ProtectedRoute>
        } />
        
        <Route path="/audit-logs" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AuditLogs />
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={<Settings />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
}