import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import { AuthModal } from './components/auth/AuthModal';
import { AIModal } from './components/ai/AIModal';

function AppContent() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [aiModal, setAiModal] = useState<{ isOpen: boolean; variant: 'ideaGen' | 'validation' }>({
    isOpen: false,
    variant: 'ideaGen'
  });

  const openAIModal = (variant: 'ideaGen' | 'validation') => {
    setAiModal({ isOpen: true, variant });
  };

  const closeAIModal = () => {
    setAiModal({ isOpen: false, variant: 'ideaGen' });
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Show landing page for unauthenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold gradient-bg bg-clip-text text-transparent mb-4">
              NicheConnect
            </h1>
            <p className="text-lg text-textSecondary mb-2">
              Build AI Startups Together
            </p>
            <p className="text-textSecondary">
              Connect with like-minded builders, validate ideas with AI, and collaborate on the next big thing.
            </p>
          </div>
          
          <div className="bg-surface rounded-xl p-8 shadow-card">
            <h2 className="text-xl font-semibold text-textPrimary mb-6">
              Ready to start building?
            </h2>
            
            <button
              onClick={() => setShowAuthModal(true)}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-primary/90 transition-colors font-medium mb-4"
            >
              Get Started
            </button>
            
            <p className="text-sm text-textSecondary">
              Join thousands of AI builders already collaborating on NicheConnect
            </p>
          </div>
        </div>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => navigate('/dashboard')}
        />
      </div>
    );
  }

  // For authenticated users, render the outlet (child routes)
  return (
    <>
      <Outlet />
      
      <AIModal
        variant={aiModal.variant}
        isOpen={aiModal.isOpen}
        onClose={closeAIModal}
      />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
