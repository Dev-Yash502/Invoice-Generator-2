import React from 'react';
import { SITE_NAME } from '../config';
import { LegalLayout } from '../LegalLayout';
import { Seo } from '../Seo';

export function CookiesPage() {
  return (
    <>
      <Seo
        title="Cookie Policy"
        description={`${SITE_NAME} cookie policy for local storage and Google AdSense.`}
        path="/cookies"
      />
      <LegalLayout title="Cookie policy">
        <p>Last updated: 30 November 2026</p>
        <p>
          {SITE_NAME} uses local storage for invoices, theme, and your ad choice. Google AdSense may set cookies to serve and measure advertisements unless you choose Essential only.
        </p>
        <p>
          Choose Essential only to use the generator without AdSense cookies. You can clear site data in your browser to reset this choice.
        </p>
      </LegalLayout>
    </>
  );
}
