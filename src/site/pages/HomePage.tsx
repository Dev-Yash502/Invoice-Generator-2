import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, IndianRupee, QrCode, ShieldCheck } from 'lucide-react';
import { AdSlot } from '../AdSlot';
import { ADSENSE_SLOT_INARTICLE, ADSENSE_SLOT_TOP, SITE_NAME, getSiteUrl } from '../config';
import { Seo } from '../Seo';

const faqs = [
  {
    q: 'Is this invoice generator online free?',
    a: 'Yes. You can create, preview, and download invoices in the browser at no charge. Ads help keep the tool free.',
  },
  {
    q: 'Can I make a GST invoice?',
    a: 'Yes. Add taxable line items and QuickBill calculates GST-ready totals in INR. You can also add UPI payment details.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No signup is required. Invoices stay in this browser unless you connect your own cloud backup.',
  },
  {
    q: 'Can I download a PDF?',
    a: 'Yes. Open preview and print or save as PDF. Ads are hidden on the printed invoice.',
  },
];

export function HomePage() {
  const siteUrl = getSiteUrl();

  return (
    <>
      <Seo
        title="Free Invoice Generator Online | GST Invoice Maker"
        description="Create a professional invoice online in minutes. Free GST invoice generator with UPI QR, live totals, and PDF download. No signup."
        path="/"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: `${SITE_NAME} Invoice Generator`,
            url: siteUrl,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            description:
              'Free invoice generator online for GST invoices, UPI payments, and PDF download.',
            featureList: [
              'GST invoice',
              'UPI QR',
              'PDF download',
              'No signup',
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: siteUrl,
            potentialAction: {
              '@type': 'ViewAction',
              target: `${siteUrl}/app`,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ]}
      />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-10 md:grid-cols-[1.1fr_0.9fr] md:pt-14">
        <div>
          <h1 className="font-headline max-w-[16ch] text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl dark:text-white">
            Free invoice generator online
          </h1>
          <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            Make GST invoices, add UPI QR, and download a PDF. Works in the browser. No signup.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/app"
              className="inline-flex min-h-12 items-center rounded-xl bg-[#635bff] px-5 text-base font-semibold text-white active:scale-[0.98] dark:bg-[#00f0ff] dark:text-[#002022]"
            >
              Create invoice
            </Link>
            <Link
              to="/how-it-works"
              className="inline-flex min-h-12 items-center rounded-xl border border-[#d5d9ea] px-5 text-base font-semibold text-neutral-800 dark:border-white/15 dark:text-white"
            >
              See how it works
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-[#e4e7f4] bg-white p-6 shadow-[0_20px_50px_rgba(80,82,140,0.08)] dark:border-white/10 dark:bg-[#121826]">
          <p className="text-sm font-semibold text-neutral-500">Sample invoice</p>
          <p className="mt-4 font-headline text-2xl font-bold">INV-2026-0042</p>
          <p className="mt-1 text-sm text-neutral-500">Due in 7 days · INR</p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><span>Website design</span><span className="font-mono">₹18,000</span></div>
            <div className="flex justify-between"><span>GST 18%</span><span className="font-mono">₹3,240</span></div>
            <div className="flex justify-between border-t border-[#e4e7f4] pt-3 font-semibold dark:border-white/10"><span>Total</span><span className="font-mono">₹21,240</span></div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot slot={ADSENSE_SLOT_TOP} />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-headline text-2xl font-bold md:text-3xl">Built for Indian businesses</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Feature icon={IndianRupee} title="Live INR totals" text="Line items, quantity, and rate update the invoice total as you type." />
          <Feature icon={ShieldCheck} title="GST-ready layout" text="Use it as a GST invoice generator for taxable supplies and clear tax breakdowns." />
          <Feature icon={QrCode} title="UPI QR payments" text="Attach UPI details so clients can pay from any UPI app." />
          <Feature icon={FileText} title="PDF in one tap" text="Preview, print, or save the invoice. Ads never print on the PDF." />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot slot={ADSENSE_SLOT_INARTICLE} />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-headline text-2xl font-bold md:text-3xl">How to create an invoice online</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { n: '1', t: 'Add your business', d: 'Pick a workspace and fill seller details once.' },
            { n: '2', t: 'Enter line items', d: 'Client name, items, rates, and tax. Totals calculate live.' },
            { n: '3', t: 'Download PDF', d: 'Preview the invoice, share it, or save a PDF copy.' },
          ].map((step) => (
            <li key={step.n} className="rounded-2xl border border-[#e4e7f4] bg-white p-5 dark:border-white/10 dark:bg-[#121826]">
              <p className="font-mono text-sm text-[#493ee5] dark:text-[#00f0ff]">{step.n}</p>
              <p className="mt-2 font-headline text-lg font-semibold">{step.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{step.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-8">
        <h2 className="font-headline text-2xl font-bold md:text-3xl">Why people search for an invoice generator online</h2>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          A client asks for a bill, you need GST-ready totals, and installing accounting software is overkill. This invoice generator online keeps the work in the browser: type items, check INR totals, attach UPI, and save a PDF.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          Use it as a day-to-day invoice maker, then read the{' '}
          <Link to="/invoice-format" className="font-medium text-[#493ee5] dark:text-[#00f0ff]">
            invoice format
          </Link>{' '}
          checklist or the{' '}
          <Link to="/free-invoice-generator" className="font-medium text-[#493ee5] dark:text-[#00f0ff]">
            free invoice generator
          </Link>{' '}
          overview if you want more detail before you start.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="font-headline text-2xl font-bold md:text-3xl">Common questions</h2>
        <div className="mt-6 divide-y divide-[#e4e7f4] dark:divide-white/10">
          {faqs.map((item) => (
            <details key={item.q} className="py-4">
              <summary className="cursor-pointer list-none font-semibold marker:content-none">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

function Feature({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#635bff]/10 text-[#493ee5] dark:bg-white/10 dark:text-[#00f0ff]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-headline text-lg font-semibold">{title}</h3>
        <p className="mt-1 max-w-[48ch] text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{text}</p>
      </div>
    </div>
  );
}
