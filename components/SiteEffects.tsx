'use client';

import { useEffect } from 'react';

/** Boots all page interactions and GSAP motion once the server-rendered page is in the DOM. */
export default function SiteEffects() {
  useEffect(() => {
    import('@/lib/site-motion')
      .then((m) => m.initSite())
      .catch((err) => {
        console.error('[motion] failed to load', err);
        document.documentElement.classList.remove('gsap-on');
        document.documentElement.classList.add('no-gsap');
      });
  }, []);
  return null;
}
