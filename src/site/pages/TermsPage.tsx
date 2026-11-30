import React from 'react';
import { CONTACT_EMAIL, SITE_NAME } from '../config';
import { LegalLayout } from '../LegalLayout';
import { Seo } from '../Seo';

export function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of Use"
        description={`${SITE_NAME} terms of use for the free invoice generator online.`}
        path="/terms"
      />
      <LegalLayout title="Terms of use">
        <p>Last updated: 30 November 2026</p>
        <p>
          {SITE_NAME} is provided free of charge as a browser tool. You are responsible for the accuracy of invoices you create, including GST amounts, client details, and payment information.
        </p>
        <p>
          The service is offered as-is. We do not guarantee uninterrupted availability, search rankings, or tax compliance. This is not legal or tax advice.
        </p>
        <p>
          Do not use the site to create fraudulent documents. Ads may appear on the website. Printed invoices hide ads.
        </p>
        <p>
          Contact: <a className="font-medium text-[#493ee5] dark:text-[#00f0ff]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </LegalLayout>
    </>
  );
}
