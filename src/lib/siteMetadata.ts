import type { Metadata } from 'next';

export const SITE_NAME = 'Giventa';
export const SITE_TITLE = 'Giventa: agentic AI, custom software and managed IT';
export const SITE_DESCRIPTION =
  'Giventa designs agentic AI, connects it to your software and data, and keeps it reliable in production. Custom software, cloud and managed IT from one engineering team.';

/** 1200x630 share image. Keep it under 300 KB so WhatsApp shows the preview. */
export const SITE_OG_IMAGE = {
  url: '/images/brand/giventa-og-1200x630.png?v=3',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Giventa: AI agents, built into the systems you run. www.giventa.com and www.adwiiseagent.ai',
};

export const SITE_ICONS: Metadata['icons'] = {
  icon: [
    { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    { url: '/images/logos/svgs/giventa-mark.svg', type: 'image/svg+xml' },
    { url: '/images/brand/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    { url: '/images/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
  ],
  apple: [{ url: '/images/brand/apple-touch-icon.png', sizes: '180x180' }],
};

/** Title, description, canonical address and share preview for a public page. */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const shareTitle = title ? `${title} | ${SITE_NAME}` : SITE_TITLE;
  return {
    title: { absolute: shareTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, title: shareTitle, description, url: path, images: [SITE_OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [SITE_OG_IMAGE.url] },
  };
}
