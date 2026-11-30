import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_NAME } from './config';

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#e4e7f4] bg-white dark:border-white/10 dark:bg-[#0a0e18]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-headline text-lg font-bold">{SITE_NAME}</p>
          <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Free invoice generator online for freelancers, shops, and small businesses in India.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-white">Product</p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <li><Link to="/app" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">Invoice generator</Link></li>
            <li><Link to="/how-it-works" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">How it works</Link></li>
            <li><Link to="/gst-invoice-generator" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">GST invoice generator</Link></li>
            <li><Link to="/free-invoice-generator" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">Free invoice generator</Link></li>
            <li><Link to="/invoice-format" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">Invoice format</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-white">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <li><Link to="/privacy" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">Privacy policy</Link></li>
            <li><Link to="/terms" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">Terms of use</Link></li>
            <li><Link to="/cookies" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">Cookie policy</Link></li>
            <li><Link to="/about" className="hover:text-[#493ee5] dark:hover:text-[#00f0ff]">About</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#e4e7f4] px-4 py-4 text-center text-xs text-neutral-500 dark:border-white/10">
        © {new Date().getFullYear()} {SITE_NAME}. Free to use in the browser.
      </div>
    </footer>
  );
}
