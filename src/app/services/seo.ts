import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://fimono.app';
const SITE_NAME = 'Fimono';

export interface SeoData {
  /** Full <title> text. */
  title: string;
  /** Meta description (~150–160 chars). */
  description: string;
  /** Route path without leading slash. Use '' for the home page. */
  path: string;
}

/**
 * Sets per-page title, description, and canonical URL. Called from each page
 * component so the values are baked into the prerendered static HTML at build
 * time (good for crawlers).
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update({ title, description, path }: SeoData): void {
    // Trailing slash: GitHub Pages serves prerendered pages as folders and
    // redirects /support to /support/, so the canonical must match the final URL.
    const url = path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`;

    this.setJsonLd([]);
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.setCanonical(url);

    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:image', content: `${SITE_URL}/og-image.png` });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'apple-itunes-app', content: 'app-id=6802087186' });
  }

  /** Replaces this site's JSON-LD blocks; baked into the prerendered HTML. */
  setJsonLd(data: object[]): void {
    this.doc.head.querySelectorAll('script[data-seo-jsonld]').forEach((n) => n.remove());
    for (const item of data) {
      const script = this.doc.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo-jsonld', '');
      script.textContent = JSON.stringify(item);
      this.doc.head.appendChild(script);
    }
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
