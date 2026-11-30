import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ReceiptText, X } from 'lucide-react';
import { NAV_LINKS, SITE_NAME } from './config';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4e7f4] bg-white/90 pt-safe backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0e18]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#635bff] text-white dark:bg-[#00f0ff] dark:text-[#002022]">
            <ReceiptText className="h-4 w-4" />
          </div>
          <span className="font-headline text-[17px] font-bold tracking-tight">{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-[#493ee5] dark:text-[#00f0ff]' : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/app"
            className="hidden min-h-11 items-center rounded-xl bg-[#635bff] px-4 text-sm font-semibold text-white active:scale-[0.98] sm:inline-flex dark:bg-[#00f0ff] dark:text-[#002022]"
          >
            Create invoice
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#e4e7f4] px-4 py-3 lg:hidden dark:border-white/10" aria-label="Mobile">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="min-h-11 rounded-xl px-3 py-2 text-sm font-medium text-neutral-800 dark:text-neutral-100"
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
