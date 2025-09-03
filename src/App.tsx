import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { AuthModal } from './components/auth/AuthModal';
import { AIModal } from './components/ai/AIModal';
import { Dashboard } from './components/pages/Dashboard';
import { Discover } from './components/pages/Discover';
import { Communities } from './components/pages/Communities';
import { Resources } from './components/pages/Resources';
import { Settings } from './components/pages/Settings';

function AppContent() {
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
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
        />
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'discover':
        return <Discover />;
      case 'communities':
        return <Communities />;
      case 'resources':
        return <Resources />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <div className="hidden lg:block">
          <Sidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onOpenAI={openAIModal}
          />
        </div>
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>

      <AIModal
        variant={aiModal.variant}
        isOpen={aiModal.isOpen}
        onClose={closeAIModal}
      />

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-bg p-4">
        <div className="flex justify-around">
          {['dashboard', 'discover', 'communities'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 rounded-md capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-primary text-white'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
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