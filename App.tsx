
import React, { useState, useEffect, useCallback } from 'react';
import { FinanceData } from './types';
import { INITIAL_DATA } from './defaults';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Accounts from './components/Accounts';
import Investments from './components/Investments';
import Loans from './components/Loans';
import Committee from './components/Committee';
import AIInsights from './components/AIInsights';
import BusinessHub from './components/BusinessHub';
import ZakatCalculator from './components/ZakatCalculator';
import ExpenseAnalytics from './components/ExpenseAnalytics';
import Sidebar from './components/Sidebar';
import SetupModal from './components/SetupModal';

const App: React.FC = () => {
  const [data, setData] = useState<FinanceData>(() => {
    const saved = localStorage.getItem('wealthway_data_v2');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState<{msg: string, type: 'success' | 'error'} | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('wealthway_data_v2', JSON.stringify(data));
  }, [data]);

  const notify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleUpdateData = useCallback((updater: (prev: FinanceData) => FinanceData) => {
    setData(prev => updater(prev));
  }, []);

  const handleImport = (importedData: FinanceData) => {
    if (importedData && importedData.accounts && importedData.transactions) {
      setData(importedData);
      notify("Backup restored successfully");
    } else {
      notify("Invalid backup file", "error");
    }
  };

  const togglePrivacy = () => {
    handleUpdateData(prev => ({
      ...prev,
      settings: { ...prev.settings, showAmounts: !prev.settings.showAmounts }
    }));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `WealthWay_v2_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Secure backup exported");
  };

  const renderContent = () => {
    const props = { data, onUpdate: handleUpdateData, notify, searchTerm };
    switch (activeTab) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'business': return <BusinessHub {...props} />;
      case 'transactions': return <Transactions {...props} />;
      case 'accounts': return <Accounts {...props} />;
      case 'investments': return <Investments {...props} />;
      case 'loans': return <Loans {...props} />;
      case 'committee': return <Committee {...props} />;
      case 'zakat': return <ZakatCalculator {...props} />;
      case 'expense-strategy': return <ExpenseAnalytics {...props} />;
      case 'ai-insights': return <AIInsights data={data} />;
      default: return <Dashboard {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex">
      {/* Sidebar for Desktop */}
      <div className="hidden lg:block">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(t) => { setActiveTab(t); setIsMobileMenuOpen(false); }} 
          onExport={handleExport} 
          onImport={handleImport}
          showAmounts={data.settings.showAmounts}
          onTogglePrivacy={togglePrivacy}
        />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-100 z-[60] flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <i className="fas fa-shield-halved"></i>
          </div>
          <span className="font-black text-slate-800 tracking-tight">WealthWay</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="w-10 h-10 flex items-center justify-center text-slate-600">
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars-staggered'} text-xl`}></i>
        </button>
      </div>

      {/* Mobile Slide-over Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] flex">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-72 h-full bg-white shadow-2xl overflow-y-auto animate-in slide-in-from-left duration-300">
             <Sidebar 
                activeTab={activeTab} 
                setActiveTab={(t) => { setActiveTab(t); setIsMobileMenuOpen(false); }} 
                onExport={handleExport} 
                onImport={handleImport}
                showAmounts={data.settings.showAmounts}
                onTogglePrivacy={togglePrivacy}
              />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-72 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-28 lg:pt-16 pb-12">
          <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div className="relative flex-1 max-w-xl">
              <i className="fas fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <input 
                type="text" 
                placeholder={`Search ${activeTab}...`} 
                className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold shadow-sm focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-3">
               <button onClick={togglePrivacy} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${data.settings.showAmounts ? 'bg-slate-50 text-slate-400' : 'bg-emerald-50 text-emerald-600 shadow-inner'}`}>
                  <i className={`fas ${data.settings.showAmounts ? 'fa-eye' : 'fa-eye-slash'}`}></i>
               </button>
            </div>
          </header>

          {renderContent()}

          {notification && (
            <div className={`fixed bottom-10 right-10 px-6 py-4 rounded-2xl shadow-2xl z-[80] flex items-center gap-3 animate-in slide-in-from-bottom-10 border ${notification.type === 'success' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-rose-600 text-white border-rose-500'}`}>
              <i className={`fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
              <span className="font-bold text-sm">{notification.msg}</span>
            </div>
          )}

          {!data.settings.initialSetup && (
            <SetupModal data={data} onComplete={(initialBalances) => {
              setData(prev => ({
                ...prev,
                accounts: initialBalances,
                settings: { ...prev.settings, initialSetup: true }
              }));
            }} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
