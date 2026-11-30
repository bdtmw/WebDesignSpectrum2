'use client';

import { useEffect } from 'react';

/** Fires the Meta Pixel Lead event once, with the same event_id the server sends to the Conversions API. */
export default function ThankYouTracker() {
  useEffect(() => {
    try {
      const id = sessionStorage.getItem('mvpLeadEvent');
      if (!id) return;
      sessionStorage.removeItem('mvpLeadEvent');
      const fire = () => window.fbq ? window.fbq('track', 'Lead', {}, { eventID: id }) : setTimeout(fire, 300);
      if (process.env.NEXT_PUBLIC_META_PIXEL_ID) fire();
    } catch { /* ignore */ }
  }, []);
  return null;
}
