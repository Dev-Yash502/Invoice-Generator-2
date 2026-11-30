import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SITE_NAME } from '../config';
import { Seo } from '../Seo';

export function AboutPage() {
  return (
    <>
      <Seo
        title={`About ${SITE_NAME}`}
        description="QuickBill is a free invoice generator online for freelancers and small businesses. Create GST invoices and download PDFs in the browser."
        path="/about"
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">About {SITE_NAME}</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          {SITE_NAME} is a free invoice generator online. It is built for freelancers, shops, and small teams who need a GST-ready invoice without installing software.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          You can create invoices, track payment status, and download a PDF. Optional cloud backup can be connected if you add your own database keys.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          The website is supported by ads after you allow them. That is how the generator stays free.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
          Contact: <a className="font-medium text-[#493ee5] dark:text-[#00f0ff]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <Link to="/app" className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-[#635bff] px-5 font-semibold text-white dark:bg-[#00f0ff] dark:text-[#002022]">
          Open the generator
        </Link>
      </article>
    </>
  );
}
