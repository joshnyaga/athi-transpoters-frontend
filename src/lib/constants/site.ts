export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'Athi Transporters',
  description: 'Professional logistics and freight services',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/images/og-image.png',
  links: {
    twitter: '#',
    github: '#',
    linkedin: '#',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
] as const;

export const FREIGHT_TYPES = [
  {
    id: 'air',
    title: 'Air Freight',
    description: 'Fast, reliable shipping for high-priority items across the globe.',
    image: '/images/freight/air-freight.avif',
  },
  {
    id: 'sea',
    title: 'Sea Freight',
    description: 'Cost-effective solutions for bulk goods, with extensive port-to-port coverage.',
    image: '/images/freight/sea-freight.avif',
  },
  {
    id: 'rail',
    title: 'Rail Freight',
    description:
      'Economical and environmentally friendly, ideal for large volumes and long distances.',
    image: '/images/freight/rail-freight.avif',
  },
  {
    id: 'road',
    title: 'Road Freight',
    description: 'Efficient transportation for regional shipments with flexible schedules.',
    image: '/images/freight/road-freight.avif',
  },
] as const;
