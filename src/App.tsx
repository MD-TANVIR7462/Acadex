import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import AppRouter from './components/Router/AppRouter';
import { Toaster } from './components/UI/Toaster';

function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <div className="min-h-screen bg-gray-50">
            <AppRouter />
            <Toaster />
          </div>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;