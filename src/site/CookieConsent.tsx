import React from 'react';
import { Link } from 'react-router-dom';
import { useConsent } from './consent';

export function CookieConsent() {
  const { consent, ready, accept, reject } = useConsent();

  if (!ready || consent) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] no-print p-4">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#e4e7f4] bg-white p-4 shadow-[0_12px_40px_rgba(24,28,32,0.12)] dark:border-white/10 dark:bg-[#121826]">
        <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-200">
          This free invoice generator uses cookies for the tool and may show Google AdSense ads that keep it free.
          Choose Essential only if you do not want ads.{' '}
          <Link to="/privacy" className="font-medium text-[#493ee5] underline-offset-2 hover:underline dark:text-[#00f0ff]">
            Privacy
          </Link>
          {' · '}
          <Link to="/cookies" className="font-medium text-[#493ee5] underline-offset-2 hover:underline dark:text-[#00f0ff]">
            Cookies
          </Link>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={accept}
            className="min-h-11 rounded-xl bg-[#635bff] px-4 text-sm font-semibold text-white active:scale-[0.98] dark:bg-[#00f0ff] dark:text-[#002022]"
          >
            Allow ads
          </button>
          <button
            type="button"
            onClick={reject}
            className="min-h-11 rounded-xl border border-[#d5d9ea] px-4 text-sm font-semibold text-neutral-800 active:scale-[0.98] dark:border-white/15 dark:text-white"
          >
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
