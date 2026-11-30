'use client';

import { useEffect } from 'react';

declare global { interface Window { fbq?: (...a: unknown[]) => void; _fbq?: unknown } }

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/** Loads the Meta Pixel only when NEXT_PUBLIC_META_PIXEL_ID is set. Fires PageView on load
 *  and ViewContent the first time the visitor reaches the "What's included" section. */
export default function MetaPixel() {
  useEffect(() => {
    // First-touch UTM / click-id capture (used by the lead form and Conversions API)
    try {
      const q = new URLSearchParams(location.search);
      const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid'];
      if (keys.some(k => q.get(k)) && !sessionStorage.getItem('mvpAttribution')) {
        const o: Record<string, string> = {};
        keys.forEach(k => { const v = q.get(k); if (v) o[k] = v; });
        sessionStorage.setItem('mvpAttribution', JSON.stringify(o));
      }
    } catch { /* storage unavailable */ }

    if (!PIXEL_ID || window.fbq) return;
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = (f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement; t.async = true; t.src = v;
      const s = b.getElementsByTagName(e)[0]; s.parentNode!.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq!('init', PIXEL_ID);
    window.fbq!('track', 'PageView');

    const target = document.getElementById('included');
    if (target && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { window.fbq?.('track', 'ViewContent', { content_name: 'MVP Development $999' }); io.disconnect(); }
      }, { threshold: 0.25 });
      io.observe(target);
    }
  }, []);
  return null;
}
