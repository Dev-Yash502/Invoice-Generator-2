import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ADSENSE_CLIENT } from './config';

const STORAGE_KEY = 'qb_ad_consent';

type ConsentValue = 'accepted' | 'rejected' | null;

type ConsentContextValue = {
  consent: ConsentValue;
  ready: boolean;
  accept: () => void;
  reject: () => void;
};

const ConsentContext = createContext<ConsentContextValue>({
  consent: null,
  ready: false,
  accept: () => {},
  reject: () => {},
});

let adsenseScriptLoaded = false;

export function loadAdsenseScript(client: string) {
  if (!client || adsenseScriptLoaded || typeof document === 'undefined') return;
  if (
    document.querySelector(`script[data-ad-client="${client}"]`) ||
    document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
  ) {
    adsenseScriptLoaded = true;
    return;
  }
  adsenseScriptLoaded = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  script.crossOrigin = 'anonymous';
  script.dataset.adClient = client;
  document.head.appendChild(script);
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentValue>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const next = saved === 'accepted' || saved === 'rejected' ? saved : null;
    setConsent(next);
    setReady(true);
    if (next !== 'rejected' && ADSENSE_CLIENT) {
      loadAdsenseScript(ADSENSE_CLIENT);
    }
  }, []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      ready,
      accept: () => {
        localStorage.setItem(STORAGE_KEY, 'accepted');
        setConsent('accepted');
        if (ADSENSE_CLIENT) loadAdsenseScript(ADSENSE_CLIENT);
      },
      reject: () => {
        localStorage.setItem(STORAGE_KEY, 'rejected');
        setConsent('rejected');
      },
    }),
    [consent, ready]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  return useContext(ConsentContext);
}
