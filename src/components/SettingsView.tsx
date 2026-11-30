import React, { useRef, useState, useEffect } from 'react';
import { Sun, Moon, Database, Download, Upload, Trash2, FileCheck, AlertTriangle, Building2, Check, FileSpreadsheet, Edit3, Save, ShieldCheck, X, Camera } from 'lucide-react';
import { Invoice, Workspace } from '../types';
import { downloadInvoicesBackup, restoreInvoicesBackup, exportInvoicesToExcel } from '../data/defaultData';

interface SettingsViewProps {
  isDark: boolean;
  onToggleTheme: () => void;
  invoices: Invoice[];
  onRestoreInvoices: (invoices: Invoice[]) => void;
  onClearAllInvoices: () => void;
  onShowToast: (msg: string) => void;
  workspaces: Record<string, Workspace>;
  activeWorkspaceKey: string;
  onSelectWorkspace: (key: string) => void;
  onUpdateWorkspace?: (workspace: Workspace) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  isDark,
  onToggleTheme,
  invoices,
  onRestoreInvoices,
  onClearAllInvoices,
  onShowToast,
  workspaces,
  activeWorkspaceKey,
  onSelectWorkspace,
  onUpdateWorkspace,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoFileInputRef = useRef<HTMLInputElement>(null);
  const activeWs = workspaces[activeWorkspaceKey] || Object.values(workspaces)[0];
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Workspace>(activeWs);

  useEffect(() => {
    if (activeWs) setEditForm(activeWs);
  }, [activeWorkspaceKey, workspaces]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSize = 256;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          setEditForm(prev => ({ ...prev, logoUrl: canvas.toDataURL('image/jpeg', 0.88) }));
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.name.trim()) {
      onShowToast('Business name cannot be empty');
      return;
    }
    const updated: Workspace = {
      ...editForm,
      initial: editForm.name.trim().charAt(0).toUpperCase() || 'B',
    };
    if (onUpdateWorkspace) {
      onUpdateWorkspace(updated);
    }
    setIsEditing(false);
    onShowToast('Business profile updated & saved!');
  };

  const handleDownload = () => {
    if (invoices.length === 0) {
      onShowToast('No invoices to backup yet!');
      return;
    }
    downloadInvoicesBackup(invoices);
    onShowToast(`Backup saved! (${invoices.length} invoices)`);
  };

  const handleExportExcel = () => {
    if (invoices.length === 0) {
      onShowToast('No invoices to export yet!');
      return;
    }
    const ok = exportInvoicesToExcel(invoices, workspaces);
    if (ok) {
      onShowToast(`Exported ${invoices.length} invoices to Excel sheet!`);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    restoreInvoicesBackup(
      file,
      (restored) => {
        onRestoreInvoices(restored);
        onShowToast(`Successfully restored ${restored.length} invoices!`);
        if (fileInputRef.current) fileInputRef.current.value = '';
      },
      (error) => {
        onShowToast(`Error: ${error}`);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    );
  };

  const handleReset = () => {
    if (invoices.length === 0) {
      onShowToast('No invoices to reset.');
      return;
    }
    const input = window.prompt(
      '⚠️ Warning: This will delete all saved invoice records.\n\nTo confirm reset, please type "RESET" below:'
    );
    if (input === 'RESET') {
      onClearAllInvoices();
      onShowToast('All invoice data has been reset.');
    } else if (input !== null) {
      onShowToast('Reset cancelled: text did not match "RESET".');
    }
  };

  return (
    <div className="flex flex-col w-full pb-8 pt-2 space-y-3.5">
      {/* 1. Business Profile Card */}
      <div className="bg-white/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10 rounded-2xl p-4 shadow-sm backdrop-blur-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#635bff]/15 dark:bg-[#00f0ff]/15 text-[#635bff] dark:text-[#00f0ff] flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-base text-neutral-900 dark:text-white">
                Business Profile
              </h3>
              <p className="text-[11px] text-neutral-500 font-mono">
                Your business details for printed invoices
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/10 dark:hover:bg-white/15 text-neutral-800 dark:text-white text-xs font-semibold active:scale-95 transition-all cursor-pointer"
          >
            {isEditing ? <X className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveProfile} className="flex flex-col gap-3 pt-2 text-xs">
            {/* Logo / Profile Picture in Settings Form */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-neutral-100/70 dark:bg-black/30 border border-neutral-200 dark:border-white/10">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-white/15 flex items-center justify-center shrink-0">
                {editForm.logoUrl ? (
                  <img src={editForm.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <Building2 className="w-5 h-5 text-neutral-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-neutral-900 dark:text-white text-xs">Business Logo / Picture</p>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="file"
                    ref={logoFileInputRef}
                    onChange={handleLogoUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => logoFileInputRef.current?.click()}
                    className="px-2 py-0.5 rounded-md bg-neutral-200 dark:bg-white/10 text-[11px] font-medium text-neutral-800 dark:text-white cursor-pointer"
                  >
                    {editForm.logoUrl ? 'Change' : 'Upload'}
                  </button>
                  {editForm.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setEditForm(prev => ({ ...prev, logoUrl: undefined }))}
                      className="text-[11px] text-red-500 font-medium cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">Company / Business Name *</label>
              <input
                type="text"
                required
                value={editForm.name}
                onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                placeholder="e.g. Acme Corporation"
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">Business Tagline / Subtitle</label>
                <input
                  type="text"
                  value={editForm.tagline}
                  onChange={e => setEditForm({ ...editForm, tagline: e.target.value })}
                  placeholder="e.g. Design & Consulting"
                  className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
                />
              </div>
              <div>
                <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">Business Type</label>
                <input
                  type="text"
                  value={editForm.agencyType}
                  onChange={e => setEditForm({ ...editForm, agencyType: e.target.value })}
                  placeholder="e.g. Digital Agency"
                  className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">Business Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                  placeholder="e.g. billing@company.com"
                  className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
                />
              </div>
              <div>
                <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">Website / Phone</label>
                <input
                  type="text"
                  value={editForm.website}
                  onChange={e => setEditForm({ ...editForm, website: e.target.value })}
                  placeholder="e.g. https://mybiz.com"
                  className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
                />
              </div>
            </div>
            <div>
              <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">UPI ID (for payments & QR)</label>
              <input
                type="text"
                value={editForm.upi}
                onChange={e => setEditForm({ ...editForm, upi: e.target.value })}
                placeholder="e.g. yourname@upi"
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>

            {/* GST Registration Choice */}
            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
                Does your company use GST? (Kya GST use hota hai?)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setEditForm({ ...editForm, hasGst: false, gstin: undefined })}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    !editForm.hasGst
                      ? 'border-[#635bff] dark:border-[#00f0ff] bg-[#635bff]/10 dark:bg-[#00f0ff]/10 shadow-sm'
                      : 'border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-black/20 hover:bg-neutral-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-neutral-900 dark:text-white">No (Non-GST)</span>
                    {!editForm.hasGst && <Check className="w-3.5 h-3.5 text-[#635bff] dark:text-[#00f0ff]" />}
                  </div>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">Freelancer / Small Biz</p>
                </button>

                <button
                  type="button"
                  onClick={() => setEditForm({ ...editForm, hasGst: true })}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    editForm.hasGst
                      ? 'border-[#635bff] dark:border-[#00f0ff] bg-[#635bff]/10 dark:bg-[#00f0ff]/10 shadow-sm'
                      : 'border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-black/20 hover:bg-neutral-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-neutral-900 dark:text-white">Yes, GST Registered</span>
                    {editForm.hasGst && <Check className="w-3.5 h-3.5 text-[#635bff] dark:text-[#00f0ff]" />}
                  </div>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">Add GSTIN on bills</p>
                </button>
              </div>
            </div>

            {editForm.hasGst && (
              <div className="animate-fadeIn">
                <label className="block text-neutral-600 dark:text-neutral-400 font-medium mb-1">GSTIN Number *</label>
                <input
                  type="text"
                  value={editForm.gstin || ''}
                  onChange={e => setEditForm({ ...editForm, gstin: e.target.value.toUpperCase() })}
                  placeholder="e.g. 07AAAAA0000A1Z5"
                  maxLength={15}
                  className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 font-mono uppercase text-neutral-900 dark:text-white outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
                />
              </div>
            )}

            <button
              type="submit"
              className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#635bff] hover:bg-[#493ee5] dark:bg-[#00f0ff] dark:hover:bg-[#00d0df] text-white dark:text-[#002022] font-semibold text-xs transition-all active:scale-98 shadow-sm cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Business Details</span>
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50/70 dark:bg-black/20 border border-neutral-200/80 dark:border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 flex items-center justify-center bg-white dark:bg-neutral-800 border border-black/5 dark:border-white/10 p-0.5">
                {activeWs?.logoUrl ? (
                  <img src={activeWs.logoUrl} alt={activeWs.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="font-bold text-sm text-[#635bff] dark:text-[#00f0ff]">{activeWs?.initial || 'B'}</span>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-headline font-semibold text-sm text-neutral-900 dark:text-white truncate">
                  {activeWs?.name || 'My Business'}
                </p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate font-mono">
                  {activeWs?.email || activeWs?.website || 'Tap Edit Profile to set your details'}
                </p>
                {activeWs?.upi && (
                  <p className="text-[10px] text-teal-600 dark:text-emerald-400 font-mono mt-0.5">
                    UPI: {activeWs.upi}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#635bff]/10 dark:bg-[#00f0ff]/10 text-[#635bff] dark:text-[#00f0ff] font-mono text-[10px] font-bold">
              <Check className="w-3.5 h-3.5" />
              <span>Active</span>
            </div>
          </div>
        )}
      </div>

      {/* 2. Privacy & Data Isolation Card */}
      <div className="bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 rounded-2xl p-4 shadow-sm backdrop-blur-xl">
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-headline font-bold text-sm text-emerald-900 dark:text-emerald-200">
              100% Private Offline Storage
            </h3>
            <p className="text-xs text-emerald-800/90 dark:text-emerald-300/90 leading-relaxed mt-1">
              Your invoices, client records, and business details are stored locally on your device only. No other visitor on the internet can ever see your data.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Theme Preference Card */}
      <div className="bg-white/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10 rounded-2xl p-4 shadow-sm backdrop-blur-xl">
        <h3 className="font-headline font-bold text-base text-neutral-900 dark:text-white mb-3">
          Theme
        </h3>

        <div className="flex flex-col gap-3 text-xs">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-100/70 dark:bg-black/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#635bff]/15 dark:bg-[#00f0ff]/15 text-[#635bff] dark:text-[#00f0ff] flex items-center justify-center">
                {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </div>
              <div>
                <p className="font-semibold text-neutral-900 dark:text-white">
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </p>
              </div>
            </div>
            <button
              onClick={onToggleTheme}
              type="button"
              className="px-3 py-1 rounded-full bg-[#635bff] dark:bg-[#00f0ff] text-white dark:text-[#002022] font-mono text-[11px] font-bold active:scale-95 transition-transform cursor-pointer"
            >
              Toggle
            </button>
          </div>
        </div>
      </div>

      {/* 4. Data & Backup Card */}
      <div className="bg-white/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10 rounded-2xl p-4 shadow-sm backdrop-blur-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/15 text-teal-600 dark:text-emerald-400 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-base text-neutral-900 dark:text-white">
                Data & Backup
              </h3>
              <p className="text-[11px] text-neutral-500 font-mono">
                {invoices.length} {invoices.length === 1 ? 'invoice' : 'invoices'} stored locally
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-700 dark:text-emerald-400 font-semibold">
            JSON
          </span>
        </div>

        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
          Export your invoice records to a secure offline JSON backup file, or restore them anytime on any device.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          {/* Export to Excel Sheet Button */}
          <button
            type="button"
            onClick={handleExportExcel}
            className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/15 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/20 border border-emerald-500/30 text-neutral-900 dark:text-white transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="font-headline font-semibold text-xs block text-emerald-800 dark:text-emerald-300">
                  Export to Excel Sheet (.xlsx)
                </span>
                <span className="text-[10px] text-neutral-500 font-mono">
                  Download all {invoices.length} invoices into a spreadsheet
                </span>
              </div>
            </div>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">
              XLS
            </span>
          </button>

          {/* Download Backup Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#635bff]/10 to-[#493ee5]/10 hover:from-[#635bff]/20 hover:to-[#493ee5]/20 dark:from-[#00f0ff]/10 dark:to-transparent border border-[#635bff]/30 dark:border-[#00f0ff]/30 text-neutral-900 dark:text-white transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#635bff] dark:bg-[#00f0ff] text-white dark:text-[#002022] flex items-center justify-center">
                <Download className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="font-headline font-semibold text-xs block">Download Backup</span>
                <span className="text-[10px] text-neutral-500 font-mono">Save all invoices to a .json file</span>
              </div>
            </div>
            <FileCheck className="w-4 h-4 text-[#635bff] dark:text-[#00f0ff]" />
          </button>

          {/* Restore Backup Button */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json,application/json"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-between p-3 rounded-xl bg-neutral-100/70 hover:bg-neutral-100 dark:bg-black/30 dark:hover:bg-white/[0.05] border border-neutral-200/80 dark:border-white/10 text-neutral-900 dark:text-white transition-all active:scale-[0.99] cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-neutral-200 dark:bg-white/10 text-neutral-700 dark:text-neutral-200 flex items-center justify-center">
                <Upload className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="font-headline font-semibold text-xs block">Restore Backup</span>
                <span className="text-[10px] text-neutral-500 font-mono">Import invoices from JSON backup</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Discreet Subtle Reset Link */}
      <div className="pt-6 pb-2 text-center">
        <button
          type="button"
          onClick={handleReset}
          className="text-[11px] font-mono text-neutral-400/50 hover:text-red-500 dark:text-neutral-600 dark:hover:text-red-400 transition-colors cursor-pointer select-none"
        >
          Reset All Invoices
        </button>
      </div>
    </div>
  );
};
