import React from 'react';

export function LegalLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      <div className="prose-legal mt-8 space-y-4 text-[16px] leading-relaxed text-neutral-700 dark:text-neutral-300">
        {children}
      </div>
    </article>
  );
}
