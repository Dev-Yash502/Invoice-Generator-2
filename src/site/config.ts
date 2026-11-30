export const SITE_NAME = 'QuickBill';

export function getSiteUrl(): string {
  const envUrl = import.meta.env.VITE_SITE_URL?.replace(/\/$/, '');
  if (envUrl) return envUrl;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://quickbill.app';
}

export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'hello@quickbill.app';

export const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT || '';
export const ADSENSE_SLOT_TOP = import.meta.env.VITE_ADSENSE_SLOT_TOP || '';
export const ADSENSE_SLOT_INARTICLE = import.meta.env.VITE_ADSENSE_SLOT_INARTICLE || '';
export const ADSENSE_SLOT_APP = import.meta.env.VITE_ADSENSE_SLOT_APP || '';

export const DEFAULT_TITLE = 'Free Invoice Generator Online | GST Invoice Maker';
export const DEFAULT_DESCRIPTION =
  'Create professional GST invoices online for free. Add items, tax, UPI QR, and download a PDF in seconds. No signup required.';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/app', label: 'Create invoice' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/gst-invoice-generator', label: 'GST invoices' },
  { to: '/free-invoice-generator', label: 'Free tool' },
  { to: '/about', label: 'About' },
] as const;
