import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../Seo';

export function HowItWorksPage() {
  return (
    <>
      <Seo
        title="How to Create an Invoice Online"
        description="Step-by-step guide to create a professional invoice online with QuickBill. Add items, GST, UPI QR, and download a PDF for free."
        path="/how-it-works"
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">How to create an invoice online</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          Use this invoice generator online when a client asks for a bill and you need something professional in a few minutes. Anyone can open the site on a phone or laptop and create an invoice without an account.
        </p>
        <ol className="mt-8 space-y-6">
          <li>
            <h2 className="font-headline text-xl font-semibold">Open the generator</h2>
            <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">
              Go to <Link to="/app" className="font-medium text-[#493ee5] dark:text-[#00f0ff]">Create invoice</Link>. Your work stays in this browser.
            </p>
          </li>
          <li>
            <h2 className="font-headline text-xl font-semibold">Fill seller and client details</h2>
            <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">
              Add your business name, the client name, and dates. A due date is set 7 days ahead by default.
            </p>
          </li>
          <li>
            <h2 className="font-headline text-xl font-semibold">Add line items and tax</h2>
            <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">
              Enter description, quantity, and rate. Totals update live in INR. For GST invoices see the{' '}
              <Link to="/gst-invoice-generator" className="font-medium text-[#493ee5] dark:text-[#00f0ff]">GST invoice generator</Link> page.
            </p>
          </li>
          <li>
            <h2 className="font-headline text-xl font-semibold">Preview and download</h2>
            <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">
              Open preview, check the numbers, then print or save as PDF. Ads are hidden on the printed page.
            </p>
          </li>
        </ol>
        <Link
          to="/app"
          className="mt-10 inline-flex min-h-12 items-center rounded-xl bg-[#635bff] px-5 font-semibold text-white dark:bg-[#00f0ff] dark:text-[#002022]"
        >
          Create invoice
        </Link>
      </article>
    </>
  );
}
