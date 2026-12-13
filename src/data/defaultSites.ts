import type {SiteListing} from '../types';

export const WHATSAPP_NUMBER = '254108561563';
export const WHATSAPP_DISPLAY = '+254 108 561 563';
export const ADMIN_HASH =
  'ff7482938c7480510f4f0c5680334ad203763415cae7e56bf63eefdcf09e318a';

export const HERO_IMAGE =
  '/src/assets/images/hero_sitevault_showcase_1797148268180.jpg';

export const DEFAULT_SITES: SiteListing[] = [
  {
    id: 1,
    name: 'Luxe Restaurant Site',
    cat: 'Restaurant',
    price: 120,
    tags: 'Menu page, Online booking, Gallery, Mobile ready',
    desc: 'Elegant restaurant website with menu, reservations and photo gallery.',
    image: '/src/assets/images/site_luxe_restaurant_1797148269403.jpg',
    turnaround: 'Same-day handover',
    highlights: [
      'Interactive food and drinks menu layout',
      'Table reservation request workflow',
      'Curated gallery and location map integration',
      'Mobile-first responsive design and SEO metadata',
    ],
  },
  {
    id: 2,
    name: 'Online Shop Starter',
    cat: 'E-commerce',
    price: 195,
    tags: 'Product catalog, Cart, WhatsApp ordering, Admin panel',
    desc: 'A complete shop with product pages, cart and order management.',
    image: '/src/assets/images/site_online_shop_1797148268636.jpg',
    turnaround: 'Same-day handover',
    highlights: [
      'Filterable product storefront with item detail views',
      'Persistent shopping cart and instant subtotal',
      'Direct WhatsApp checkout summary for fast closing',
      'Built-in catalog and order management dashboard',
    ],
  },
  {
    id: 3,
    name: 'Personal Portfolio Pro',
    cat: 'Portfolio',
    price: 65,
    tags: 'Projects, About, Contact form, Fast loading',
    desc: 'Clean portfolio for freelancers, designers and developers.',
    image: '/src/assets/images/site_portfolio_pro_1797148268632.jpg',
    turnaround: 'Same-day handover',
    highlights: [
      'Case study grid for showcasing completed work',
      'Biography, services overview, and credentials section',
      'Validated client enquiry form with instant feedback',
      'Lightweight compressed assets for fast page loads',
    ],
  },
  {
    id: 4,
    name: 'Car Dealer Showcase',
    cat: 'Automotive',
    price: 155,
    tags: 'Car listings, Filters, Enquiry button, Gallery',
    desc: 'Showcase cars for sale with photos, prices and direct enquiries.',
    image: '/src/assets/images/site_car_dealer_1797148268706.jpg',
    turnaround: 'Same-day handover',
    highlights: [
      'Vehicle inventory cards with mileage, year, and USD pricing',
      'Multi-criteria filtering by body type and budget',
      'Multi-photo vehicle gallery and spec sheet layout',
      'One-tap WhatsApp enquiry per vehicle listing',
    ],
  },
];

export function formatUsd(amount: number): string {
  return `$${Number(amount || 0).toLocaleString('en-US')}`;
}

export function buildWhatsAppUrl(site: Pick<SiteListing, 'name' | 'price'>): string {
  const message = `Hello SiteVault, I want to buy: ${site.name} (${formatUsd(site.price)} USD)`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
