import React from 'react';
import { CONTACT_EMAIL, SITE_NAME } from '../config';
import { LegalLayout } from '../LegalLayout';
import { Seo } from '../Seo';

export function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description={`${SITE_NAME} privacy policy. How the free invoice generator uses cookies, local storage, and Google AdSense.`}
        path="/privacy"
      />
      <LegalLayout title="Privacy policy">
        <p>Last updated: 30 November 2026</p>
        <p>
          {SITE_NAME} is a browser-based invoice generator. This policy explains what data is stored, how ads work, and how to contact us.
        </p>
        <h2 className="pt-4 font-headline text-xl font-semibold text-neutral-950 dark:text-white">Invoice data</h2>
        <p>
          Invoice drafts and settings are saved in your browser with local storage. We do not need an account. If you connect a cloud database with your own keys, that data is stored with your provider, not on a {SITE_NAME} server we control.
        </p>
        <h2 className="pt-4 font-headline text-xl font-semibold text-neutral-950 dark:text-white">Cookies and ads</h2>
        <p>
          Google AdSense may use cookies and device identifiers to show ads, measure them, and limit how often you see the same ad, unless you choose Essential only. Google and its partners may collect and process data as described in{' '}
          <a className="font-medium text-[#493ee5] dark:text-[#00f0ff]" href="https://policies.google.com/technologies/ads" rel="noopener noreferrer" target="_blank">
            Google advertising technologies
          </a>
          . You can opt out of personalized ads at{' '}
          <a className="font-medium text-[#493ee5] dark:text-[#00f0ff]" href="https://www.google.com/settings/ads" rel="noopener noreferrer" target="_blank">
            Google Ads Settings
          </a>
          .
        </p>
        <h2 className="pt-4 font-headline text-xl font-semibold text-neutral-950 dark:text-white">Essential cookies</h2>
        <p>
          We store your theme, workspace choice, invoices, and ad-consent choice in local storage so the site works the next time you open it.
        </p>
        <h2 className="pt-4 font-headline text-xl font-semibold text-neutral-950 dark:text-white">Contact</h2>
        <p>
          Questions: <a className="font-medium text-[#493ee5] dark:text-[#00f0ff]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </LegalLayout>
    </>
  );
}
