import React from 'react';
import { Plus } from 'lucide-react';

interface BottomNavProps {
  currentView?: 'dashboard' | 'editor' | 'preview' | 'settings';
  onSelectView?: (view: 'dashboard' | 'editor' | 'preview' | 'settings') => void;
  onNewInvoice: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  onNewInvoice,
}) => {
  return (
    <nav className="fixed bottom-4 left-0 right-0 z-40 pb-safe pointer-events-none no-print">
      <div className="max-w-[580px] mx-auto flex items-center justify-center px-4">
        {/* Center Floating Plus FAB */}
        <button
          onClick={onNewInvoice}
          aria-label="Create New Invoice"
          type="button"
          className="pointer-events-auto flex items-center justify-center w-14 h-14 p-3.5 rounded-full bg-gradient-to-tr from-[#635bff] to-[#493ee5] dark:from-[#00f0ff] dark:to-[#571bc1] text-white dark:text-[#002022] shadow-lg shadow-[#635bff]/35 dark:shadow-[0_0_24px_rgba(0,240,255,0.6)] active:scale-90 transition-transform cursor-pointer"
        >
          <Plus className="w-7 h-7 stroke-[2.5]" />
        </button>
      </div>
    </nav>
  );
};
