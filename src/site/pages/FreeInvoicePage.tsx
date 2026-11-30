import React from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../AdSlot';
import { ADSENSE_SLOT_INARTICLE, SITE_NAME, getSiteUrl } from '../config';
import { Seo } from '../Seo';

export function FreeInvoicePage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <Seo
        title="Free Invoice Generator | No Signup PDF Invoice"
        description="Free invoice generator for freelancers and small businesses. Make an invoice online, add UPI, and save a PDF. No account needed."
        path="/free-invoice-generator"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Free Invoice Generator',
          url: `${siteUrl}/free-invoice-generator`,
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: siteUrl },
        }}
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Free invoice generator</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          {SITE_NAME} is a free invoice generator you can use in the browser. There is no signup wall, no watermark on the PDF, and no desktop install.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          Open the tool, add your business name, client, and line items, then download the invoice. Drafts stay on this device unless you connect your own cloud backup.
        </p>
        <AdSlot slot={ADSENSE_SLOT_INARTICLE} className="my-8" />
        <h2 className="font-headline text-xl font-semibold">Who it is for</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700 dark:text-neutral-300">
          <li>Freelancers who bill by project or hourly rate</li>
          <li>Shops that need a GST-ready bill in INR</li>
          <li>Agencies sending retainers with UPI payment details</li>
        </ul>
        <h2 className="mt-8 font-headline text-xl font-semibold">What you get without paying</h2>
        <p className="mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300">
          Live totals, GST-friendly layout, UPI QR, payment status on the dashboard, and print-to-PDF. The site stays free because ads can appear around the tool, never on the printed invoice.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          If you need the GST-specific walkthrough, use the{' '}
          <Link to="/gst-invoice-generator" className="font-medium text-[#493ee5] dark:text-[#00f0ff]">
            GST invoice generator
          </Link>{' '}
          page. For the fields every invoice should carry, see{' '}
          <Link to="/invoice-format" className="font-medium text-[#493ee5] dark:text-[#00f0ff]">
            invoice format
          </Link>
          .
        </p>
        <Link
          to="/app"
          className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-[#635bff] px-5 font-semibold text-white dark:bg-[#00f0ff] dark:text-[#002022]"
        >
          Create a free invoice
        </Link>
      </article>
    </>
  );
}
