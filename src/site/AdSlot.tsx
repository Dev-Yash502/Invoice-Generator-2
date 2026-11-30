import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT } from './config';
import { useConsent } from './consent';

type AdSlotProps = {
  slot?: string;
  format?: string;
  className?: string;
};

export function AdSlot({ slot, format = 'auto', className = '' }: AdSlotProps) {
  const { consent } = useConsent();
  const pushed = useRef(false);
  // Show ads unless the visitor opted out. Google's review crawler never clicks "Allow ads".
  const showLiveAd = Boolean(ADSENSE_CLIENT && slot && consent !== 'rejected');

  useEffect(() => {
    if (!showLiveAd || pushed.current) return;
    pushed.current = true;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      pushed.current = false;
    }
  }, [showLiveAd]);

  if (!showLiveAd) {
    if (import.meta.env.DEV) {
      return (
        <div
          className={`ad-slot no-print flex min-h-[100px] items-center justify-center rounded-xl border border-dashed border-[#c9cde3] bg-white/70 text-sm text-neutral-500 dark:border-white/15 dark:bg-white/5 dark:text-neutral-400 ${className}`}
          aria-hidden="true"
        >
          Ad placeholder (connect AdSense to go live)
        </div>
      );
    }
    return null;
  }

  return (
    <div className={`ad-slot no-print min-h-[100px] overflow-hidden ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
