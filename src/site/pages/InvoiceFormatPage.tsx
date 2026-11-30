import React from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../AdSlot';
import { ADSENSE_SLOT_INARTICLE, SITE_NAME, getSiteUrl } from '../config';
import { Seo } from '../Seo';

const fields = [
  { t: 'Seller details', d: 'Your legal business name, address, phone, email, and GSTIN if you are registered.' },
  { t: 'Buyer details', d: 'Client name, company, billing address, and GSTIN when you bill a registered business.' },
  { t: 'Invoice identity', d: 'A unique invoice number, invoice date, and due date. Do not reuse numbers.' },
  { t: 'Line items', d: 'Description, quantity, rate, and taxable value. Add HSN or SAC in the description when needed.' },
  { t: 'Tax', d: 'GST amount and the payable total in INR. Confirm rates with your CA.' },
  { t: 'Payment', d: 'Bank details or UPI ID so the client can pay without extra emails.' },
];

export function InvoiceFormatPage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <Seo
        title="Invoice Format in India | What to Include"
        description="Invoice format for India: business details, GST, line items, payment terms, and UPI. Use the free generator to fill a professional layout."
        path="/invoice-format"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Invoice format in India',
          author: { '@type': 'Organization', name: SITE_NAME },
          url: `${siteUrl}/invoice-format`,
        }}
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Invoice format in India</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          A clear invoice format helps you get paid and keeps books easy to audit. Use this checklist, then fill the same fields in the free invoice generator.
        </p>
        <ol className="mt-8 space-y-5">
          {fields.map((item, index) => (
            <li key={item.t}>
              <h2 className="font-headline text-xl font-semibold">
                {index + 1}. {item.t}
              </h2>
              <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">{item.d}</p>
            </li>
          ))}
        </ol>
        <AdSlot slot={ADSENSE_SLOT_INARTICLE} className="my-8" />
        <h2 className="font-headline text-xl font-semibold">How to fill this format online</h2>
        <p className="mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300">
          Open {SITE_NAME}, add seller and client details once, then enter items. Totals update as you type. Preview the page and save a PDF. Ads are hidden on print.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-neutral-500">
          This page is a practical layout guide, not tax advice. GST rules depend on your registration and place of supply.
        </p>
        <Link
          to="/app"
          className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-[#635bff] px-5 font-semibold text-white dark:bg-[#00f0ff] dark:text-[#002022]"
        >
          Fill this format
        </Link>
      </article>
    </>
  );
}
