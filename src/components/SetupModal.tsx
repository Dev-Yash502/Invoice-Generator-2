import React, { useState, useRef } from 'react';
import { Building2, Camera, Upload, Check, Sparkles, X, ArrowRight } from 'lucide-react';
import { Workspace } from '../types';

interface SetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (workspace: Workspace) => void;
  initialWorkspace: Workspace;
}

export const SetupModal: React.FC<SetupModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialWorkspace,
}) => {
  const [name, setName] = useState(initialWorkspace.name === 'My Business' ? '' : initialWorkspace.name);
  const [tagline, setTagline] = useState(initialWorkspace.tagline === 'Professional Services & Invoicing' ? '' : initialWorkspace.tagline);
  const [agencyType, setAgencyType] = useState(initialWorkspace.agencyType === 'Business / Freelance Agency' ? '' : initialWorkspace.agencyType);
  const [email, setEmail] = useState(initialWorkspace.email === 'contact@example.com' ? '' : initialWorkspace.email);
  const [website, setWebsite] = useState(initialWorkspace.website === 'https://example.com' ? '' : initialWorkspace.website);
  const [upi, setUpi] = useState(initialWorkspace.upi === 'business@upi' ? '' : initialWorkspace.upi);
  const [hasGst, setHasGst] = useState(Boolean(initialWorkspace.hasGst || initialWorkspace.gstin));
  const [gstin, setGstin] = useState(initialWorkspace.gstin || '');
  const [logoUrl, setLogoUrl] = useState(initialWorkspace.logoUrl || '');
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Handle logo / profile picture file upload with base64 conversion & resizing
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, WebP)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Resize image to max 256x256 to keep localStorage fast & lightweight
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
          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          setLogoUrl(dataUrl);
          setError('');
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your business or company name');
      return;
    }

    const updated: Workspace = {
      ...initialWorkspace,
      name: name.trim(),
      initial: name.trim().charAt(0).toUpperCase() || 'B',
      tagline: tagline.trim() || 'Professional Invoicing',
      agencyType: agencyType.trim() || 'Business & Consulting',
      email: email.trim(),
      website: website.trim(),
      upi: upi.trim(),
      hasGst: hasGst,
      gstin: hasGst ? gstin.trim() : undefined,
      logoUrl: logoUrl.trim() || undefined,
    };

    onSave(updated);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-md my-auto rounded-3xl bg-white dark:bg-[#111624] border border-neutral-200 dark:border-white/10 p-6 shadow-2xl flex flex-col gap-4 text-neutral-900 dark:text-white">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#635bff] to-[#8b5cf6] dark:from-[#571bc1] dark:to-[#00f0ff] p-0.5 shadow-md shadow-[#635bff]/25 flex items-center justify-center">
              <div className="w-full h-full bg-white dark:bg-[#0a0e18] rounded-[14px] flex items-center justify-center text-[#635bff] dark:text-[#00f0ff]">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h2 className="font-headline font-bold text-lg leading-snug text-neutral-900 dark:text-white">
                Set Up Your Business Profile
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                Ye details aapke sabhi invoices par dikhengi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-700 dark:hover:text-white p-1 rounded-lg"
            title="Skip for now"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 text-xs">
          {/* Logo / Profile Picture Upload */}
          <div className="flex items-center gap-4 p-3 rounded-2xl bg-neutral-50 dark:bg-black/30 border border-neutral-200/80 dark:border-white/5">
            <div className="relative group shrink-0">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-neutral-200 dark:border-white/15 bg-white dark:bg-neutral-800 flex items-center justify-center shadow-sm">
                {logoUrl ? (
                  <img src={logoUrl} alt="Business logo" className="w-full h-full object-cover" />
                ) : (
                  <Building2 className="w-7 h-7 text-neutral-400" />
                )}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#635bff] dark:bg-[#00f0ff] text-white dark:text-[#002022] flex items-center justify-center shadow cursor-pointer active:scale-95"
                title="Upload Photo"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-neutral-900 dark:text-white text-xs">
                Profile Picture / Logo
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                PNG, JPG ya WebP upload karo
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleLogoUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1 rounded-lg bg-neutral-200 dark:bg-white/10 hover:bg-neutral-300 dark:hover:bg-white/15 text-neutral-800 dark:text-white font-medium text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  <span>{logoUrl ? 'Change' : 'Upload'}</span>
                </button>
                {logoUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="text-[11px] text-red-500 hover:text-red-600 font-medium cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
              Company / Business Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Apex Design Studio, Sharma Traders, etc."
              className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3.5 py-2.5 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff] transition-colors"
            />
          </div>

          {/* Tagline & Business Type */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
                Tagline / Subtitle
              </label>
              <input
                type="text"
                value={tagline}
                onChange={e => setTagline(e.target.value)}
                placeholder="e.g. Creative Solutions"
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>
            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
                Business Type
              </label>
              <input
                type="text"
                value={agencyType}
                onChange={e => setAgencyType(e.target.value)}
                placeholder="e.g. Freelancer, Agency"
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>
          </div>

          {/* Email & Phone / Website */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="billing@yourbiz.com"
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>
            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
                Website / Phone
              </label>
              <input
                type="text"
                value={website}
                onChange={e => setWebsite(e.target.value)}
                placeholder="+91 9876543210"
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>
          </div>

          {/* UPI ID */}
          <div>
            <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
              UPI ID (for payments & QR code)
            </label>
            <input
              type="text"
              value={upi}
              onChange={e => setUpi(e.target.value)}
              placeholder="e.g. yourname@upi"
              className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
            />
          </div>

          {/* Does your company use GST? Option */}
          <div className="pt-1">
            <label className="block text-neutral-800 dark:text-neutral-200 font-semibold mb-1.5 text-xs">
              Does your company use GST? (Kya GST use hota hai?)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHasGst(false)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  !hasGst
                    ? 'border-[#635bff] dark:border-[#00f0ff] bg-[#635bff]/10 dark:bg-[#00f0ff]/10 shadow-sm'
                    : 'border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-black/20 hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-neutral-900 dark:text-white">No (Non-GST)</span>
                  {!hasGst && <Check className="w-4 h-4 text-[#635bff] dark:text-[#00f0ff]" />}
                </div>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Freelancers / Small Business
                </p>
              </button>

              <button
                type="button"
                onClick={() => setHasGst(true)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  hasGst
                    ? 'border-[#635bff] dark:border-[#00f0ff] bg-[#635bff]/10 dark:bg-[#00f0ff]/10 shadow-sm'
                    : 'border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-black/20 hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-neutral-900 dark:text-white">Yes, GST Registered</span>
                  {hasGst && <Check className="w-4 h-4 text-[#635bff] dark:text-[#00f0ff]" />}
                </div>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Calculate GST on invoices
                </p>
              </button>
            </div>
          </div>

          {/* Conditional GSTIN Field */}
          {hasGst && (
            <div className="animate-fadeIn">
              <label className="block text-neutral-700 dark:text-neutral-300 font-medium mb-1">
                GSTIN Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={gstin}
                onChange={e => setGstin(e.target.value.toUpperCase())}
                placeholder="e.g. 07AAAAA0000A1Z5"
                maxLength={15}
                className="w-full bg-neutral-50 dark:bg-black/30 border border-neutral-300 dark:border-white/15 rounded-xl px-3 py-2 font-mono uppercase text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:border-[#635bff] dark:focus:border-[#00f0ff]"
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-2 w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-[#635bff] to-[#493ee5] dark:from-[#00f0ff] dark:to-[#00c0cf] text-white dark:text-[#002022] font-headline font-bold text-sm shadow-lg shadow-[#635bff]/25 dark:shadow-[0_0_20px_rgba(0,240,255,0.4)] active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>Save & Start Creating Invoices</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="text-center text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 text-[11px] font-mono transition-colors cursor-pointer py-1"
          >
            Skip for now (you can edit anytime in Settings)
          </button>
        </form>
      </div>
    </div>
  );
};