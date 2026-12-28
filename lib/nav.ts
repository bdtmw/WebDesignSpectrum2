import type { NavItem } from '@/components/Header';

/** The site-wide menu (same on every page). `base` is '' on the homepage, '/' elsewhere so hash links still resolve. */
export const SERVICES_CHILDREN = [
  { href: '/seo-friendly-web-design', label: 'SEO-Friendly Web Design' },
  { href: '/wyoming-web-design', label: 'Web Design in Wyoming' },
  { href: '/mvp-development', label: 'MVP Development' },
  { href: '/ai-receptionist', label: 'AI Receptionist' },
];

export function siteNav(base: '' | '/' = '/', local?: Partial<Record<'services' | 'work' | 'process' | 'pricing' | 'faq', string>>): NavItem[] {
  const h = (id: string, key: keyof NonNullable<typeof local>) => local?.[key] ?? `${base}#${id}`;
  return [
    { href: h('services', 'services'), label: 'Services', children: SERVICES_CHILDREN },
    { href: h('work', 'work'), label: 'Portfolio' },
    { href: h('process', 'process'), label: 'Process' },
    { href: local?.pricing ?? '/pricing', label: 'Pricing' },
    { href: h('faq', 'faq'), label: 'FAQ' },
  ];
}
