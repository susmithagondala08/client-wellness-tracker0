import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Activity, Sparkles, LogOut, CheckCircle2 } from 'lucide-react';
import { Client } from './types';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ClientListView from './components/ClientListView';
import ClientForm from './components/ClientForm';
import ReportsView from './components/ReportsView';
import ClientDetailModal from './components/ClientDetailModal';

export default function App() {
  // Authentication State
  const [authToken, setAuthToken] = useState<string | null>(() => localStorage.getItem('hyu-auth-token'));
  const [user, setUser] = useState<{ username: string; name: string; role: string } | null>(() => {
    const cached = localStorage.getItem('hyu-auth-user');
    return cached ? JSON.parse(cached) : null;
  });

  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Active overlays/flows
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [selectedClientIdForDetails, setSelectedClientIdForDetails] = useState<number | null>(null);
  const [detailsClientInfo, setDetailsClientInfo] = useState<Client | null>(null);

  // Database synchronizers
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Toast notifications state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  // Handle successful logins
  const handleLogin = (token: string, userData: { username: string; name: string }) => {
    const fullUser = { ...userData, role: 'Administrator' };
    localStorage.setItem('hyu-auth-token', token);
    localStorage.setItem('hyu-auth-user', JSON.stringify(fullUser));
    setAuthToken(token);
    setUser(fullUser);
  };

  // Handle logouts
  const handleLogout = () => {
    localStorage.removeItem('hyu-auth-token');
    localStorage.removeItem('hyu-auth-user');
    setAuthToken(null);
    setUser(null);
    setActiveTab('dashboard');
  };

  // View Client triggers
  const handleViewClientDetails = async (clientId: number) => {
    try {
      const response = await fetch(`/api/clients/${clientId}`);
      if (response.ok) {
        const clientData = await response.json();
        setDetailsClientInfo(clientData);
        setSelectedClientIdForDetails(clientId);
      } else {
        setToast({ message: 'Could not fetch client records', type: 'error' });
      }
    } catch (e) {
      setToast({ message: 'Network failure reaching backend server.', type: 'error' });
    }
  };

  // Close details overlay
  const handleCloseDetails = () => {
    setSelectedClientIdForDetails(null);
    setDetailsClientInfo(null);
  };

  // Trigger editing context
  const handleEditClientTrigger = (client: Client) => {
    setEditingClient(client);
    handleCloseDetails();
    setActiveTab('add_client'); // load form tab
  };

  // Trigger deletion from detail overlay
  const handleDeleteTriggerFromModal = async (id: number) => {
    try {
      const response = await fetch(`/api/clients/${id}`, { method: 'DELETE' });
      if (response.ok) {
        handleCloseDetails();
        triggerRefresh();
        setToast({ message: 'Client profile deleted successfully.', type: 'success' });
      } else {
        setToast({ message: 'Failed to delete client profile.', type: 'error' });
      }
    } catch (err) {
      setToast({ message: 'Network error deleting client.', type: 'error' });
    }
  };

  const handleSaveFormComplete = () => {
    setEditingClient(null);
    triggerRefresh();
    setActiveTab('clients'); // return to database list
  };

  const handleCancelForm = () => {
    setEditingClient(null);
    setActiveTab('clients');
  };

  // Auto close mobile drawer on tab click
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [activeTab]);

  // If unauthorized, show login
  if (!authToken) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800" id="main-app-container">
      
      {/* 1. Large Screen Sidebar */}
      <div className="hidden lg:flex shrink-0">
        <Sidebar 
          activeTab={activeTab === 'add_client' ? 'add_client' : activeTab} 
          setActiveTab={(tab) => {
            if (tab !== 'add_client') setEditingClient(null); // clean form context
            setActiveTab(tab);
          }} 
          user={user} 
          onLogout={handleLogout} 
        />
      </div>

      {/* 2. Mobile Responsive Drawer Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex select-none">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" 
            onClick={() => setIsMobileSidebarOpen(false)}
          />

          {/* Drawer body */}
          <div className="relative z-50 flex flex-col w-64 bg-slate-950 animate-slide-right h-full">
            <div className="absolute top-4 right-4">
              <button 
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={(tab) => {
                if (tab !== 'add_client') setEditingClient(null);
                setActiveTab(tab);
              }} 
              user={user} 
              onLogout={handleLogout} 
            />
          </div>
        </div>
      )}

      {/* 3. Main Workspace Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Mobile Header Bar */}
        <header className="lg:hidden h-16 bg-slate-900 px-6 border-b border-slate-800 flex items-center justify-between shrink-0 text-white select-none">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
              <Activity className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-sm tracking-wide">HYU Wellness</span>
          </div>

          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {/* Dynamic page/view loader */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {activeTab === 'dashboard' && (
            <DashboardView 
              onNavigate={(tab) => {
                if (tab !== 'add_client') setEditingClient(null);
                setActiveTab(tab);
              }}
              onViewClient={handleViewClientDetails}
              onRefreshTrigger={refreshTrigger}
            />
          )}

          {activeTab === 'clients' && (
            <ClientListView 
              onEditClient={handleEditClientTrigger}
              onViewClient={handleViewClientDetails}
              onRegisterNew={() => {
                setEditingClient(null);
                setActiveTab('add_client');
              }}
              refreshTrigger={refreshTrigger}
              triggerRefresh={triggerRefresh}
            />
          )}

          {activeTab === 'add_client' && (
            <ClientForm 
              existingClient={editingClient}
              onSaveComplete={handleSaveFormComplete}
              onCancel={handleCancelForm}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView />
          )}
        </main>
      </div>

      {/* 4. Client Details popup modal */}
      {selectedClientIdForDetails !== null && detailsClientInfo !== null && (
        <ClientDetailModal 
          client={detailsClientInfo}
          onClose={handleCloseDetails}
          onEditTrigger={handleEditClientTrigger}
          onDeleteTrigger={handleDeleteTriggerFromModal}
        />
      )}

      {/* Floating Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 p-3.5 rounded-xl shadow-lg border animate-slide-up flex items-center gap-2 text-xs font-bold select-none ${
          toast.type === 'success' 
            ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
            : 'bg-red-50 border-red-100 text-red-800'
        }`}>
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

    </div>
  );
}
