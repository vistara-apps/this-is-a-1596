import React from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import App from './App';
import { Dashboard } from './components/pages/Dashboard';
import { Discover } from './components/pages/Discover';
import { Communities } from './components/pages/Communities';
import { Resources } from './components/pages/Resources';
import { Settings } from './components/pages/Settings';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';

// Protected route wrapper
const ProtectedRoute = () => {
  const { user, isLoading } = useAuth();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Render the protected layout
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      
      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-bg p-4">
        <div className="flex justify-around">
          {['dashboard', 'discover', 'communities'].map((tab) => (
            <a
              key={tab}
              href={`/${tab}`}
              className={`px-3 py-2 rounded-md capitalize transition-colors ${
                window.location.pathname === `/${tab}`
                  ? 'bg-primary text-white'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              {tab}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

// Define routes
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />
      }
    ]
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'discover',
        element: <Discover />
      },
      {
        path: 'communities',
        element: <Communities />
      },
      {
        path: 'resources',
        element: <Resources />
      },
      {
        path: 'settings',
        element: <Settings />
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]);

