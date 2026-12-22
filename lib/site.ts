/**
 * Horizon's own details. Nothing here is carried over from the reference site.
 * Empty strings / nulls render as clearly marked placeholders or are hidden.
 */
export const site = {
  name: 'Horizon',
  /** Full registered name, used in titles, search results and structured data. */
  legalName: 'Horizon Technovations',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.horizontechnovations.co.uk',
  email: 'info@horizontechnovations.co.uk',
  description:
    'Horizon Technovations builds GoHighLevel systems (websites and funnels, CRM, workflow automation, AI voice and follow-up, email and SMS, ads and SEO) so every lead gets followed up automatically.',
  /** e.g. 'https://calendly.com/your-handle/30min'. Empty = "Book a call" buttons go to the contact page. */
  bookingUrl: '',
  /** e.g. '+44 7700 900000'. Empty = WhatsApp is hidden everywhere. */
  whatsapp: '',
  founder: {
    name: 'Abdullah Imran',
    role: 'Founder, Horizon Technovations',
    linkedin: 'https://www.linkedin.com/in/abdullah-imran-horizon/',
    /** Add the file to /public and set e.g. '/founder.jpg'. Null shows the placeholder frame. */
    photo: '/founder.jpg' as string | null,
    /** Replace with the real biography. Null shows the placeholder block. */
    bio: null as string | null,
  },
  socials: [
    { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/abdullah-imran-horizon/' },
    { label: 'Instagram', short: 'ig', href: '' },
    { label: 'YouTube', short: 'yt', href: '' },
  ],
  nav: [
    { href: '/services', label: 'Services' },
    { href: '/#how', label: 'How it works' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
};

export const bookHref = () => site.bookingUrl || '/contact';
export const whatsappHref = () => (site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/[^\d]/g, '')}` : '');
