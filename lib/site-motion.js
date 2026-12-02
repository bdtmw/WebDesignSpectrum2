/* Site interactions + premium GSAP motion.
 * Runs once per page load from <SiteEffects />. Works on the server-rendered markup,
 * and falls back to a static page if GSAP is unavailable or the visitor prefers reduced motion. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';

export function initSite() {
  if (window.__wdsInit) return;
  window.__wdsInit = true;
  // expose plugins for the feature checks below
  Object.assign(window, { gsap, ScrollTrigger, ScrollSmoother, SplitText, Flip });
  window.__wdsMotionReady = true;

  const root = document.documentElement;
  const fine = matchMedia('(pointer:fine)').matches;
  let useGsap = root.classList.contains('gsap-on');
  let smoother = null;
  const refresh = () => { if (useGsap && window.ScrollTrigger) ScrollTrigger.refresh(); };

  /* ---------- basics ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('togglePh')?.addEventListener('click', () => document.body.classList.add('hide-ph'));

  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const toggle = document.getElementById('menuToggle'), links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => { const o = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', o); });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }));

  /* ---------- accordions (GSAP height animation, native fallback) ---------- */
  function accordion(sel) {
    const items = [...document.querySelectorAll(sel)];
    const bodyOf = d => d.querySelector('summary').nextElementSibling;
    const close = d => {
      if (!useGsap) { d.open = false; return; }
      const b = bodyOf(d);
      gsap.to(b, { height: 0, paddingBottom: 0, opacity: 0, duration: .45, ease: 'power3.inOut', overwrite: true,
        onComplete: () => { d.open = false; gsap.set(b, { clearProps: 'height,paddingBottom,opacity' }); refresh(); } });
    };
    items.forEach(d => d.querySelector('summary').addEventListener('click', e => {
      e.preventDefault();
      if (d.open) { close(d); return; }
      items.forEach(o => { if (o !== d && o.open) close(o); });
      d.open = true;
      if (useGsap) gsap.from(bodyOf(d), { height: 0, paddingBottom: 0, opacity: 0, duration: .6, ease: 'power3.out', overwrite: true,
        clearProps: 'height,paddingBottom,opacity', onComplete: refresh });
    }));
  }
  accordion('.svc details');
  accordion('.faq details');

  /* ---------- project filters (GSAP Flip) ---------- */
  const projects = [...document.querySelectorAll('.project')];
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
    const f = b.dataset.filter;
    const apply = () => projects.forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
    if (useGsap && window.Flip) {
      const state = Flip.getState(projects);
      apply();
      Flip.from(state, {
        duration: .75, ease: 'power3.inOut', absolute: true, scale: true,
        onEnter: els => gsap.fromTo(els, { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: .6, ease: 'power3.out' }),
        onLeave: els => gsap.to(els, { opacity: 0, scale: .85, duration: .4, ease: 'power3.in' }),
        onComplete: refresh
      });
    } else apply();
  }));

  /* ---------- testimonials slider ---------- */
  const track = document.getElementById('tTrack');
  if (track) {
  const stepW = () => track.querySelector('.t-card').getBoundingClientRect().width + 24;
  document.getElementById('tPrev').addEventListener('click', () => track.scrollBy({ left: -stepW(), behavior: 'smooth' }));
  document.getElementById('tNext').addEventListener('click', () => track.scrollBy({ left: stepW(), behavior: 'smooth' }));
  }

  /* ---------- pricing toggle ---------- */
  document.querySelectorAll('.toggle button').forEach(b => b.addEventListener('click', () => {
    const panel = document.getElementById('panel-' + b.dataset.panel);
    if (panel.classList.contains('active')) return;
    document.querySelectorAll('.toggle button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
    document.querySelectorAll('.price-panel').forEach(p => p.classList.toggle('active', p === panel));
    if (useGsap) gsap.fromTo(panel.children, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, stagger: .08, ease: 'expo.out', onComplete: refresh });
  }));
  document.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => {
    const r = document.getElementById(b.dataset.plan); if (r) r.checked = true;
  }));

  /* ---------- two-step form (only on pages that include the site quote form) ---------- */
  if (document.getElementById('quoteForm')) {
  const steps = document.querySelectorAll('.form-step');
  function show(n) {
    steps.forEach(s => s.classList.toggle('active', +s.dataset.step === n));
    document.getElementById('progressBar').style.width = (n === 1 ? 50 : 100) + '%';
    document.getElementById('stepLabel').textContent = 'Step ' + n + ' of 2';
    const active = document.querySelector('.form-step.active');
    if (useGsap) gsap.from(active.children, { y: 24, autoAlpha: 0, duration: .6, stagger: .05, ease: 'power3.out' });
    const first = active.querySelector('input:not([type=radio]), input:checked, select');
    if (first) first.focus({ preventScroll: true });
  }
  document.getElementById('next').addEventListener('click', () => {
    const chosen = document.querySelector('input[name="project"]:checked');
    document.getElementById('projectErr').classList.toggle('show', !chosen);
    if (chosen) show(2);
  });
  document.getElementById('back').addEventListener('click', () => show(1));
  const form = document.getElementById('quoteForm');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('name'), email = document.getElementById('email');
    const nOk = name.value.trim().length > 1, eOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    document.getElementById('f-name').classList.toggle('error', !nOk);
    document.getElementById('f-email').classList.toggle('error', !eOk);
    if (!nOk) return name.focus();
    if (!eOk) return email.focus();

    const submitBtn = form.querySelector('button[type="submit"]');
    const errBox = document.getElementById('formError');
    if (errBox) errBox.textContent = '';
    submitBtn.disabled = true;
    const original = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending…';
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error('Request failed');
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = original;
      if (errBox) errBox.textContent = 'Sorry, something went wrong. Please call (307) 218-3240 or email info@webdesignspectrum.com.';
      return;
    }
    if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead');

    steps.forEach(s => s.classList.remove('active'));
    document.getElementById('progress').style.display = 'none';
    document.getElementById('reassure').style.display = 'none';
    document.getElementById('success').classList.add('show');
    if (useGsap) {
      gsap.from('#success .ok', { scale: 0, rotation: -90, duration: .8, ease: 'back.out(2)' });
      gsap.from('#success h3, #success p', { y: 20, autoAlpha: 0, duration: .7, stagger: .08, delay: .2, ease: 'power3.out' });
    }
  });
  }

  /* ---------- fallback (no GSAP / reduced motion) ---------- */
  function simpleReveal() {
    const els = document.querySelectorAll('.reveal, #stats');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
      els.forEach(el => io.observe(el));
    } else els.forEach(el => el.classList.add('in'));
  }

  function bailOut(err) {
    console.error('[motion] falling back to static page:', err);
    useGsap = false;
    try { if (smoother) smoother.kill(); ScrollTrigger.getAll().forEach(t => t.kill()); gsap.globalTimeline.clear(); } catch (e) {}
    document.querySelectorAll('#smooth-wrapper, #smooth-content, #smooth-content *, .header').forEach(el => {
      ['opacity', 'visibility', 'transform', 'clipPath', 'translate', 'rotate', 'scale', 'height', 'position', 'inset', 'overflow', 'width'].forEach(p => { el.style[p] = ''; });
    });
    root.classList.remove('gsap-on'); root.classList.add('no-gsap');
    document.body.classList.remove('has-cursor');
    simpleReveal();
  }

  if (!useGsap) { simpleReveal(); return; }

  /* =====================================================================
     PREMIUM MOTION (GSAP 3.13: ScrollTrigger, ScrollSmoother, SplitText, Flip)
     ===================================================================== */
  try {
    const plugins = [ScrollTrigger, SplitText];
    if (window.ScrollSmoother) plugins.push(ScrollSmoother);
    if (window.Flip) plugins.push(Flip);
    gsap.registerPlugin(...plugins);
    gsap.defaults({ ease: 'expo.out' });

    /* Smooth scroll on desktop mouse/trackpad only (touch keeps native scroll) */
    if (fine && window.ScrollSmoother) {
      smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, effects: true });
      document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const id = a.getAttribute('href'); if (id.length < 2) return;
        const t = document.querySelector(id); if (!t) return;
        e.preventDefault(); smoother.scrollTo(t, true, 'top 90px');
      }));
    }

    /* ---- Intro: curtain → header → split headline → image wipe ---- */
    gsap.set(['.header', '.hero .pill', '.hero h1', '.hero-side', '.hero .media.big'], { visibility: 'visible' });
    let seen = false;
    try { seen = sessionStorage.getItem('wdsIntro') === '1'; sessionStorage.setItem('wdsIntro', '1'); } catch (e) {}
    const intro = gsap.timeline();
    if (!seen) {
      intro.from('.curtain-mask .logo', { yPercent: 110, duration: .8 })
           .to('.curtain', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '+=.2')
           .addLabel('in', '-=.5');
    } else {
      gsap.set('.curtain', { display: 'none' });
      intro.addLabel('in', .05);
    }
    intro.from('.header', { yPercent: -100, autoAlpha: 0, duration: 1 }, 'in')
         .from('.hero .pill', { y: 24, autoAlpha: 0, duration: .9 }, 'in')
         .fromTo('.hero .media.big', { clipPath: 'inset(100% 0% 0% 0% round 12px)' }, { clipPath: 'inset(0% 0% 0% 0% round 12px)', duration: 1.5, ease: 'expo.inOut' }, 'in+=.15')
         .from('.hero-side > *', { y: 50, autoAlpha: 0, duration: 1.1, stagger: .09 }, 'in+=.4')
         .set('.curtain', { display: 'none' });

    /* Headline: split AFTER fonts load and re-split on resize (autoSplit), so lines never get clipped */
    const h1Delay = seen ? .1 : 1.55;
    SplitText.create('.hero h1', {
      type: 'lines,words', mask: 'lines', autoSplit: true,
      onSplit: self => gsap.from(self.words, { yPercent: 115, duration: 1.3, stagger: .05, ease: 'expo.out', delay: h1Delay })
    });

    /* Hero image drifts slower than the page */
    gsap.to('.hero .media.big', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    /* ---- Logo marquee: infinite loop that speeds up with scroll velocity ---- */
    const mq = document.querySelector('.marquee');
    if (mq) {
    const loop = gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
    ScrollTrigger.create({
      trigger: '.marquee', start: 'top bottom', end: 'bottom top',
      onUpdate: self => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
        gsap.to(loop, { timeScale: boost, duration: .15, overwrite: true,
          onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1.2, ease: 'power2.out' }) });
      }
    });
    mq.addEventListener('mouseenter', () => gsap.to(loop, { timeScale: .15, duration: .6, overwrite: true }));
    mq.addEventListener('mouseleave', () => gsap.to(loop, { timeScale: 1, duration: .6, overwrite: true }));
    }

    /* ---- About statement: words light up as you scroll ---- */
    const st = SplitText.create('#statement', { type: 'words' });
    gsap.fromTo(st.words, { opacity: .15 }, { opacity: 1, ease: 'none', stagger: .1,
      scrollTrigger: { trigger: '#statement', start: 'top 80%', end: 'bottom 45%', scrub: true } });

    /* ---- Stat cards: tilted stack straightens on scroll (Vixcra-style) ---- */
    gsap.from('.stat', {
      rotation: i => (i % 2 ? -8 : -14), x: i => (i % 2 ? -40 : 0), y: 140, ease: 'none', stagger: .04,
      scrollTrigger: { trigger: '#stats', start: 'top bottom', end: 'top 40%', scrub: 1 }
    });

    /* ---- Section labels, titles (line-mask reveal), intros ---- */
    gsap.utils.toArray('.label').forEach(el => {
      if (el.closest('.hero') || el.closest('.reveal')) return;
      gsap.from(el, { y: 20, autoAlpha: 0, duration: .9, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray('.section-title, .footer-cta h2').forEach(el => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: self => gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: .1,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      });
    });
    gsap.utils.toArray('.head-center p').forEach(el =>
      gsap.from(el, { y: 24, autoAlpha: 0, duration: 1, delay: .15, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

    /* ---- Generic content: staggered fade-up in batches ---- */
    gsap.set('.reveal', { autoAlpha: 0, y: 60 });
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%', once: true,
      onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, stagger: .09, overwrite: true })
    });

    /* ---- Projects: clip-path opens while scrolling, content rises ---- */
    gsap.utils.toArray('.project').forEach(p => {
      gsap.fromTo(p, { clipPath: 'inset(12% 8% 12% 8% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 12px)', ease: 'none',
        scrollTrigger: { trigger: p, start: 'top 95%', end: 'top 45%', scrub: true } });
      gsap.from(p.querySelectorAll('.ptop, .result'), { y: 40, autoAlpha: 0, duration: 1, stagger: .12,
        scrollTrigger: { trigger: p, start: 'top 75%', once: true } });
    });

    /* ---- Testimonials: black band expands to full width, cards slide in ---- */
    gsap.fromTo('#reviews', { clipPath: 'inset(0% 4% 0% 4% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: '#reviews', start: 'top bottom', end: 'top 30%', scrub: true } });
    gsap.from('.t-card', { x: 240, autoAlpha: 0, duration: 1.4, stagger: .12, scrollTrigger: { trigger: '#tTrack', start: 'top 85%', once: true } });

    /* ---- Process: pinned section, one step per scroll, image on the right ---- */
    ScrollTrigger.matchMedia({
      '(min-width: 901px)': function () {
        const steps = gsap.utils.toArray('.pstep');
        const imgs = gsap.utils.toArray('.pimg');
        if (!steps.length || steps.length !== imgs.length) return;
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: { trigger: '.pscroll', start: 'top 100px', end: () => '+=' + (steps.length * 70) + '%', pin: true, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true }
        });
        tl.to('.pbar', { scaleX: 1, ease: 'none', duration: steps.length - 1 }, 0);
        const dots = gsap.utils.toArray('.pdot');
        gsap.set(dots, { opacity: .35 }); if (dots[0]) gsap.set(dots[0], { opacity: 1 });
        for (let i = 1; i < steps.length; i++) {
          const t = i - .5;
          tl.to(steps[i - 1], { autoAlpha: 0, y: -40, duration: .5 }, t)
            .fromTo(steps[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .5 }, t + .1)
            .to(imgs[i - 1], { opacity: 0, duration: .5 }, t + .3)
            .to(dots[i] || {}, { opacity: 1, duration: .4 }, t + .1)
            .fromTo(imgs[i], { opacity: 1, clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .6 }, t);
        }
        tl.to({}, { duration: .4 });
      }
    });

    /* ---- Industry chips pop in ---- */
    gsap.from('.chip', { y: 30, scale: .9, autoAlpha: 0, duration: .8, stagger: .05, ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.chips', start: 'top 88%', once: true } });

    /* ---- Red sections: abstract shapes drift, waves sway with scroll ---- */
    gsap.utils.toArray('.deco-rings').forEach(d => gsap.to(d, { rotation: 60, yPercent: -18, ease: 'none',
      scrollTrigger: { trigger: d.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.utils.toArray('.deco-dots').forEach(d => gsap.to(d, { yPercent: 40, ease: 'none',
      scrollTrigger: { trigger: d.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.utils.toArray('.deco-blob').forEach((b, i) => gsap.to(b, { x: i % 2 ? -60 : 60, y: 40, scale: 1.15, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    gsap.utils.toArray('.wave').forEach(w => {
      const st = { trigger: w.parentElement, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.to(w.querySelector('.w1'), { xPercent: -7, ease: 'none', scrollTrigger: st });
      gsap.to(w.querySelector('.w2'), { xPercent: 5, ease: 'none', scrollTrigger: { ...st } });
    });

    /* ---- Desktop-only: magnetic buttons + custom cursor ---- */
    if (fine) {
      gsap.utils.toArray('.btn-pink, .btn-dark, .t-nav button, .project .go').forEach(el => {
        const xTo = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3.out' });
        el.addEventListener('mousemove', e => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * .3);
          yTo((e.clientY - r.top - r.height / 2) * .4);
        });
        el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.35)', overwrite: true }));
      });

      document.body.classList.add('has-cursor');
      const c = document.querySelector('.cursor');
      const cx = gsap.quickTo(c, 'x', { duration: .35, ease: 'power3' });
      const cy = gsap.quickTo(c, 'y', { duration: .35, ease: 'power3' });
      gsap.set(c, { autoAlpha: 0 });
      addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); gsap.to(c, { autoAlpha: 1, duration: .2, overwrite: 'auto' }); });
      document.addEventListener('mouseleave', () => gsap.to(c, { autoAlpha: 0, duration: .2 }));
      document.querySelectorAll('a, button, summary, label, select').forEach(el => {
        el.addEventListener('mouseenter', () => gsap.to(c, { scale: 1.6, duration: .3, overwrite: 'auto' }));
        el.addEventListener('mouseleave', () => gsap.to(c, { scale: 1, duration: .3, overwrite: 'auto' }));
      });
      projects.forEach(p => {
        p.addEventListener('mouseenter', () => { c.classList.add('is-view'); gsap.to(c, { scale: 2.6, duration: .35, overwrite: 'auto' }); });
        p.addEventListener('mouseleave', () => { c.classList.remove('is-view'); gsap.to(c, { scale: 1, duration: .35, overwrite: 'auto' }); });
      });
    }

    /* Re-measure once web fonts have loaded (split lines & trigger positions) */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    addEventListener('load', refresh);

    /* Arriving with a #hash (e.g. /#pricing from another page): jump to it once layout and pinned sections are measured */
    if (location.hash.length > 1) {
      let target = null;
      try { target = document.querySelector(location.hash); } catch (e) {}
      if (target) {
        const jump = () => { ScrollTrigger.refresh(); if (smoother) smoother.scrollTo(target, false, 'top 90px'); else target.scrollIntoView(); };
        setTimeout(jump, 1500);
        setTimeout(jump, 3200);
      }
    }
  } catch (err) {
    bailOut(err);
  }
}
