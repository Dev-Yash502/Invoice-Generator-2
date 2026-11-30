import React from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../AdSlot';
import { ADSENSE_SLOT_INARTICLE } from '../config';
import { Seo } from '../Seo';

export function GstInvoicePage() {
  return (
    <>
      <Seo
        title="GST Invoice Generator India | Free Online"
        description="Free GST invoice generator for India. Create GST invoices online with INR totals, tax breakdown, UPI QR, and PDF download."
        path="/gst-invoice-generator"
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">GST invoice generator</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          Create a GST invoice online for services and goods billed in India. QuickBill is a free invoice generator with INR totals and a clean PDF.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          A useful GST invoice usually includes your business name, client name, invoice number, date, taxable value, GST amount, and a payable total. Add HSN or SAC in the item description when your accountant asks for it. If you bill from India in INR, this GST invoice generator keeps the layout readable for clients and for your own records.
        </p>
        <AdSlot slot={ADSENSE_SLOT_INARTICLE} className="my-8" />
        <h2 className="font-headline text-xl font-semibold">What this tool does</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700 dark:text-neutral-300">
          <li>Builds professional invoices in the browser</li>
          <li>Calculates live totals as you edit rates and quantity</li>
          <li>Supports UPI QR so clients can pay faster</li>
          <li>Exports a print-ready PDF without ads on the page</li>
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-neutral-500">
          QuickBill helps you prepare invoices. It is not tax advice. Confirm GSTIN, place of supply, and rates with your CA.
        </p>
        <Link
          to="/app"
          className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-[#635bff] px-5 font-semibold text-white dark:bg-[#00f0ff] dark:text-[#002022]"
        >
          Create GST invoice
        </Link>
      </article>
    </>
  );
}
