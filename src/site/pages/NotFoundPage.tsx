import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../Seo';
import { SiteFooter } from '../SiteFooter';
import { SiteHeader } from '../SiteHeader';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#f4f6ff] dark:bg-[#0a0e18]">
      <Seo title="Page not found" path="/404" noindex />
      <SiteHeader />
      <main className="mx-auto flex max-w-xl flex-1 flex-col justify-center px-4 py-16">
        <h1 className="font-headline text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400">That link does not exist. Create an invoice or go back home.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/" className="inline-flex min-h-11 items-center rounded-xl border border-[#d5d9ea] px-4 font-semibold dark:border-white/15">
            Home
          </Link>
          <Link to="/app" className="inline-flex min-h-11 items-center rounded-xl bg-[#635bff] px-4 font-semibold text-white dark:bg-[#00f0ff] dark:text-[#002022]">
            Create invoice
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
