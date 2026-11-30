/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Workspace, Invoice, ClientPreset } from './types';
import { DEFAULT_WORKSPACES, getInvoiceAmountPaid, getInvoicePaymentStatus, getInvoiceTotal, downloadInvoicesBackup } from './data/defaultData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DashboardView } from './components/DashboardView';
import { SetupModal } from './components/SetupModal';
import { Toast } from './components/Toast';
import { Seo } from './site/Seo';

// Lazy-loaded views — only downloaded when user navigates to them
const EditorView   = lazy(() => import('./components/EditorView').then(m => ({ default: m.EditorView })));
const PreviewView  = lazy(() => import('./components/PreviewView').then(m => ({ default: m.PreviewView })));
const SettingsView = lazy(() => import('./components/SettingsView').then(m => ({ default: m.SettingsView })));
const ReceiptModal = lazy(() => import('./components/ReceiptModal').then(m => ({ default: m.ReceiptModal })));

// Minimal spinner shown while a lazy chunk loads
const ViewLoader = () => (
  <div className="flex items-center justify-center flex-1 min-h-[60vh]">
    <div className="w-8 h-8 rounded-full border-[3px] border-[#635bff]/30 border-t-[#635bff] dark:border-[#00f0ff]/30 dark:border-t-[#00f0ff] animate-spin" />
  </div>
);

export default function App() {
  // Theme state
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('qb_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('qb_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('qb_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  // View navigation state — persists across refresh
  const [currentView, setCurrentView] = useState<'dashboard' | 'editor' | 'preview' | 'settings'>(() => {
    if (window.history.state && window.history.state.view) {
      return window.history.state.view;
    }
    const saved = localStorage.getItem('qb_current_view');
    if (saved === 'editor' || saved === 'preview' || saved === 'settings') {
      return saved;
    }
    return 'dashboard';
  });

  useEffect(() => {
    localStorage.setItem('qb_current_view', currentView);
  }, [currentView]);

  // Workspaces state — isolated per user in localStorage
  const [workspaces, setWorkspaces] = useState<Record<string, Workspace>>(() => {
    const saved = localStorage.getItem('qb_workspaces');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
          if (!parsed.zen && !parsed.pearlio && !parsed['pearlio-col']) {
            return parsed;
          }
        }
      } catch (e) {}
    }
    return DEFAULT_WORKSPACES;
  });

  useEffect(() => {
    localStorage.setItem('qb_workspaces', JSON.stringify(workspaces));
  }, [workspaces]);

  const [activeWorkspaceKey, setActiveWorkspaceKey] = useState<string>(() => {
    const saved = localStorage.getItem('qb_active_ws');
    if (saved && saved !== 'zen' && saved !== 'pearlio' && saved !== 'pearlio-col' && workspaces[saved]) {
      return saved;
    }
    return Object.keys(workspaces)[0] || 'default';
  });

  useEffect(() => {
    localStorage.setItem('qb_active_ws', activeWorkspaceKey);
  }, [activeWorkspaceKey]);

  // Clean legacy workspace references
  useEffect(() => {
    const savedWs = localStorage.getItem('qb_active_ws');
    if (savedWs === 'zen' || savedWs === 'pearlio' || savedWs === 'pearlio-col') {
      localStorage.setItem('qb_active_ws', 'default');
      setActiveWorkspaceKey('default');
    }
  }, []);

  // Invoices state — 100% private to this browser/device
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('qb_invoices');
    if (saved) {
      try {
        const list = JSON.parse(saved) as Invoice[];
        if (Array.isArray(list)) {
          return list.filter(inv => inv.workspaceKey !== 'zen' && inv.workspaceKey !== 'pearlio' && inv.workspaceKey !== 'pearlio-col');
        }
      } catch (e) {}
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('qb_invoices', JSON.stringify(invoices));
  }, [invoices]);

  // Issue unique invoice numbers
  const issueInvoiceNumber = (_wsKey: string): string => {
    const year = new Date().getFullYear();
    const prefix = 'INV';
    const storageKey = `qb_invoice_seq_${year}`;
    const pattern = new RegExp(`^${prefix}-${year}-(\\d+)$`);
    const highestExisting = invoices
      .reduce((highest, invoice) => Math.max(highest, Number(invoice.id.match(pattern)?.[1] || 0)), 0);
    const sequence = Math.max(Number(localStorage.getItem(storageKey)) || 1, highestExisting + 1);
    localStorage.setItem(storageKey, String(sequence + 1));
    return `${prefix}-${year}-${String(sequence).padStart(4, '0')}`;
  };

  const createNewInvoiceDraft = (wsKey: string, id = ''): Invoice => {
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 7);

    return {
      id: id || issueInvoiceNumber(wsKey),
      issueDate: today.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      clientName: '',
      clientPhone: '',
      clientEmail: '',
      clientCompany: '',
      clientAvatar: '',
      status: 'Draft',
      amountPaid: 0,
      workspaceKey: wsKey,
      items: [
        { id: '1', desc: '', notes: '', qty: 1, rate: 0 },
      ],
    };
  };

  // Active working invoice — auto-saves so data NEVER becomes blank on refresh!
  const [workingInvoice, setWorkingInvoice] = useState<Invoice>(() => {
    const savedDraft = localStorage.getItem('qb_working_draft');
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        if (parsed && parsed.id && Array.isArray(parsed.items)) {
          return parsed;
        }
      } catch (e) {}
    }
    return createNewInvoiceDraft(activeWorkspaceKey);
  });

  useEffect(() => {
    localStorage.setItem('qb_working_draft', JSON.stringify(workingInvoice));
  }, [workingInvoice]);

  // Modals & Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  // First-time business profile setup modal (opens automatically on first visit)
  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(() => {
    return !localStorage.getItem('qb_setup_completed');
  });

  const handleSaveInitialSetup = (updated: Workspace) => {
    setWorkspaces(prev => ({
      ...prev,
      [updated.key]: updated,
    }));
    localStorage.setItem('qb_setup_completed', 'true');
    setIsSetupOpen(false);
    showToast(`Welcome! ${updated.name} profile is ready`);
  };

  const handleCloseSetup = () => {
    localStorage.setItem('qb_setup_completed', 'true');
    setIsSetupOpen(false);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Browser History & In-App Navigation Synchronization
  const navigateTo = (newView: 'dashboard' | 'editor' | 'preview' | 'settings') => {
    if (newView === currentView) return;
    window.history.pushState({ view: newView }, '');
    setCurrentView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync browser back/forward buttons
  useEffect(() => {
    if (!window.history.state || !window.history.state.view) {
      window.history.replaceState({ view: currentView }, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      if (isReceiptOpen) {
        setIsReceiptOpen(false);
        return;
      }
      const targetView = (event.state?.view || 'dashboard') as 'dashboard' | 'editor' | 'preview' | 'settings';
      setCurrentView(targetView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isReceiptOpen, currentView]);

  // Navigation handlers
  const handleBack = () => {
    if (isReceiptOpen) {
      setIsReceiptOpen(false);
      return;
    }
    if (window.history.state && window.history.state.view && window.history.state.view !== 'dashboard') {
      window.history.back();
    } else {
      if (currentView === 'editor') setCurrentView('dashboard');
      else if (currentView === 'preview') setCurrentView('editor');
      else if (currentView === 'settings') setCurrentView('dashboard');
      else setCurrentView('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenReceipt = () => {
    window.history.pushState({ view: currentView, modal: 'receipt' }, '');
    setIsReceiptOpen(true);
  };

  const handleStartNewInvoice = () => {
    const draft = createNewInvoiceDraft(activeWorkspaceKey, issueInvoiceNumber(activeWorkspaceKey));
    setWorkingInvoice(draft);
    localStorage.setItem('qb_working_draft', JSON.stringify(draft));
    navigateTo('editor');
  };

  const handlePreviewInvoice = (inv: Invoice) => {
    setWorkingInvoice(inv);
    localStorage.setItem('qb_working_draft', JSON.stringify(inv));
    if (inv.workspaceKey && workspaces[inv.workspaceKey]) {
      setActiveWorkspaceKey(inv.workspaceKey);
    }
    navigateTo('preview');
  };

  const handleCompileAndPreview = () => {
    const total = getInvoiceTotal(workingInvoice);
    const amountPaid = getInvoiceAmountPaid(workingInvoice, total);
    const savedInvoice = { ...workingInvoice, amountPaid, status: getInvoicePaymentStatus(amountPaid, total) };
    setWorkingInvoice(savedInvoice);
    localStorage.setItem('qb_working_draft', JSON.stringify(savedInvoice));
    // Save or update in invoice collection
    setInvoices(prev => {
      const idx = prev.findIndex(i => i.id === savedInvoice.id && i.workspaceKey === savedInvoice.workspaceKey);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = savedInvoice;
        return copy;
      } else {
        return [savedInvoice, ...prev];
      }
    });
    navigateTo('preview');
    showToast('Invoice saved & ready for preview');
  };

  const handleUpdateInvoicePayment = (invId: string, amountPaid: number) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id !== invId) return inv;
      const total = getInvoiceTotal(inv);
      const validAmount = Math.min(total, Math.max(0, amountPaid));
      const status = getInvoicePaymentStatus(validAmount, total);
      return { ...inv, amountPaid: validAmount, status };
    }));
  };

  const handleRestoreInvoices = (restored: Invoice[]) => {
    setInvoices(restored);
  };

  const handleClearAllInvoices = () => {
    setInvoices([]);
    localStorage.removeItem('qb_invoices');
    localStorage.removeItem('qb_working_draft');
    const freshDraft = createNewInvoiceDraft(activeWorkspaceKey);
    setWorkingInvoice(freshDraft);
    localStorage.setItem('qb_working_draft', JSON.stringify(freshDraft));
  };

  const handleUpdateWorkspace = (updated: Workspace) => {
    setWorkspaces(prev => ({
      ...prev,
      [updated.key]: updated,
    }));
  };

  const activeWs = workspaces[activeWorkspaceKey] || Object.values(workspaces)[0];
  const savedClients = Object.values(invoices.reduce<Record<string, ClientPreset>>((clients, invoice) => {
    if (invoice.clientName?.trim()) {
      const key = invoice.clientName.trim().toLowerCase();
      clients[key] = { name: invoice.clientName, company: invoice.clientCompany, phone: invoice.clientPhone, email: invoice.clientEmail, avatar: invoice.clientAvatar };
    }
    return clients;
  }, {}));

  return (
    <div className="bg-[#f4f6ff] text-[#181c20] dark:bg-[#0a0e18] dark:text-[#dfe2f1] font-sans antialiased min-h-screen flex flex-col transition-colors duration-300">
      <Seo
        title="Create Invoice Online Free"
        description="Create a professional GST invoice online. Add items, UPI QR, and download a PDF. Free invoice generator. No signup."
        path="/app"
      />
      {/* Toast Notification */}
      <Toast message={toastMessage} />

      {/* Top Application Header */}
      <Header
        currentView={currentView}
        onBack={handleBack}
        onOpenSettings={() => navigateTo('settings')}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        activeWorkspace={activeWs}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-24 max-w-[580px] mx-auto px-4">
        {/* Ambient Glow Orbs for Luminous / Obsidian Feel */}
        <div className="fixed top-20 -left-12 w-52 h-52 bg-[#635bff]/10 dark:bg-[#00f0ff]/15 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="fixed top-96 -right-12 w-60 h-60 bg-teal-400/10 dark:bg-[#571bc1]/25 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* View Routing — lazy views wrapped in Suspense */}
        {currentView === 'dashboard' && (
          <DashboardView
            workspaces={workspaces}
            activeWorkspaceKey={activeWorkspaceKey}
            onSelectWorkspace={setActiveWorkspaceKey}
            invoices={invoices}
            onOpenNewInvoice={handleStartNewInvoice}
            onPreviewInvoice={handlePreviewInvoice}
            onUpdateInvoicePayment={handleUpdateInvoicePayment}
            onOpenSettings={() => navigateTo('settings')}
          />
        )}

        <Suspense fallback={<ViewLoader />}>
          {currentView === 'editor' && (
            <EditorView
              activeWorkspaceKey={activeWorkspaceKey}
              workspace={activeWs}
              invoice={workingInvoice}
              clients={savedClients}
              onUpdateInvoice={setWorkingInvoice}
              onPreview={handleCompileAndPreview}
            />
          )}

          {currentView === 'preview' && activeWs && (
            <PreviewView
              workspace={activeWs!}
              invoice={workingInvoice}
              onEdit={() => navigateTo('editor')}
              onShowReceipt={handleOpenReceipt}
              onShowToast={showToast}
            />
          )}

          {currentView === 'settings' && (
            <SettingsView
              isDark={isDark}
              onToggleTheme={toggleTheme}
              invoices={invoices}
              onRestoreInvoices={handleRestoreInvoices}
              onClearAllInvoices={handleClearAllInvoices}
              onShowToast={showToast}
              workspaces={workspaces}
              activeWorkspaceKey={activeWorkspaceKey}
              onSelectWorkspace={setActiveWorkspaceKey}
              onUpdateWorkspace={handleUpdateWorkspace}
            />
          )}
        </Suspense>
      </main>

      {/* First-time User Onboarding / Business Profile Setup Modal */}
      {activeWs && (
        <SetupModal
          isOpen={isSetupOpen}
          onClose={handleCloseSetup}
          onSave={handleSaveInitialSetup}
          initialWorkspace={activeWs}
        />
      )}

      {/* Payment Clearance Slip (Receipt Modal) — lazy loaded */}
      <Suspense fallback={null}>
        {activeWs && <ReceiptModal
          isOpen={isReceiptOpen}
          onClose={() => setIsReceiptOpen(false)}
          invoice={workingInvoice}
          workspace={activeWs}
        />}
      </Suspense>


      {/* Fixed Bottom Tab Navigation */}
      <BottomNav
        currentView={currentView}
        onSelectView={navigateTo}
        onNewInvoice={handleStartNewInvoice}
      />
    </div>
  );
}
