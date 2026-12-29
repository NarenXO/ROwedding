import { defineConfig } from 'vite';
import type { HtmlTagDescriptor, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { SITE_CONTENT } from './src/data/content';

function injectSeoMetadataPlugin(): Plugin {
  const { seo, couple } = SITE_CONTENT;
  const ogImageUrl = `${seo.canonicalUrl}${seo.ogImage}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: `${couple.groomFull} & ${couple.brideFull} — Engagement`,
      startDate: '2027-02-17T18:30:00+05:30',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'Sam Mahal',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sam Mahal, Ambattur',
          addressLocality: 'Chennai',
          addressRegion: 'TN',
          addressCountry: 'IN',
        },
      },
      image: [ogImageUrl],
      description: seo.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: `${couple.groomFull} & ${couple.brideFull} — Wedding`,
      startDate: '2027-02-18T09:00:00+05:30',
      endDate: '2027-02-18T10:00:00+05:30',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'Sam Mahal',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sam Mahal, Ambattur',
          addressLocality: 'Chennai',
          addressRegion: 'TN',
          addressCountry: 'IN',
        },
      },
      image: [ogImageUrl],
      description: seo.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: `${couple.groomFull} & ${couple.brideFull} — Reception`,
      startDate: '2027-02-21T18:30:00+05:30',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'Sri Rama Kalyana Mandapam',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Sai Baba Colony, Coimbatore',
          addressRegion: 'TN',
          addressCountry: 'IN',
        },
      },
      image: [ogImageUrl],
      description: 'Reception celebration at Sri Rama Kalyana Mandapam, Sai Baba Colony, Coimbatore.',
    },
  ];

  return {
    name: 'inject-seo-metadata',
    transformIndexHtml(html) {
      const updatedHtml = html.replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`);

      const tags: HtmlTagDescriptor[] = [
        { tag: 'meta', attrs: { name: 'description', content: seo.description }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'canonical', href: seo.canonicalUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:title', content: seo.title }, injectTo: 'head' },
        {
          tag: 'meta',
          attrs: { property: 'og:description', content: seo.description },
          injectTo: 'head',
        },
        { tag: 'meta', attrs: { property: 'og:url', content: seo.canonicalUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: ogImageUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
        {
          tag: 'meta',
          attrs: { property: 'og:image:alt', content: seo.ogImageAlt },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
          injectTo: 'head',
        },
        { tag: 'meta', attrs: { name: 'twitter:title', content: seo.title }, injectTo: 'head' },
        {
          tag: 'meta',
          attrs: { name: 'twitter:description', content: seo.description },
          injectTo: 'head',
        },
        { tag: 'meta', attrs: { name: 'twitter:image', content: ogImageUrl }, injectTo: 'head' },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(structuredData),
          injectTo: 'head',
        },
      ];

      return { html: updatedHtml, tags };
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), injectSeoMetadataPlugin()],
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          motion: ['framer-motion'],
          gsap: ['gsap'],
          lenis: ['lenis'],
        },
      },
    },
  },
});
