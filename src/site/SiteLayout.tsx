import React from 'react';
import { Outlet } from 'react-router-dom';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function SiteLayout() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#f4f6ff] text-[#181c20] dark:bg-[#0a0e18] dark:text-[#dfe2f1]">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
