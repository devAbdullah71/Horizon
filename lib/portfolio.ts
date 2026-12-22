/**
 * Real client work shown on /work.
 * Roles are described exactly as Abdullah described his part, never stretched.
 * Screenshots are client data: private details (customer names, phone numbers,
 * private URLs, browser tabs) are blurred in the image files before they go in /public/work.
 */

export type Tag = 'Website' | 'Funnel' | 'GoHighLevel' | 'Automation' | 'Outreach';

export interface Proof {
  kind: 'image' | 'page';
  /** Path in /public. 'page' = a full-length page capture shown in a scrolling frame. */
  src: string;
  w: number;
  h: number;
  title: string;
  caption: string;
}

export interface Project {
  id: string;
  client: string;
  industry: string;
  /** Live site. */
  url: string;
  /** Short host shown in the browser bar. */
  host: string;
  /** True when the site allows itself to be previewed inside another page. */
  embeddable: boolean;
  /** When the live link is the client's main site rather than the piece we built. */
  urlNote?: string;
  cover: string;
  tags: Tag[];
  /** What Horizon did, in plain words. */
  role: string;
  summary: string;
  proofs: Proof[];
  featured?: boolean;
  /** Extra explainer rendered for the Franchise Rocket Broker Filter. */
  flow?: { title: string; intro: string; steps: { k: string; t: string }[] };
}

export const projects: Project[] = [
  {
    id: 'franchise-rocket',
    client: 'Franchise Rocket',
    industry: 'Franchise recruitment',
    url: 'https://franchiserocket.io/',
    host: 'franchiserocket.io',
    embeddable: true,
    cover: '/work/site-franchiserocket.webp',
    tags: ['Website', 'Funnel', 'GoHighLevel', 'Automation', 'Outreach'],
    role: 'Website and funnel, GoHighLevel, n8n automation and LinkedIn outreach',
    summary:
      'The full growth stack for a franchise recruitment brand: the website and funnel, the GoHighLevel account behind it, a multi-channel LinkedIn and email outreach system, and a custom n8n automation that answers real estate brokers with the best available territory.',
    featured: true,
    proofs: [
      { kind: 'image', src: '/work/broker-filter.webp', w: 1280, h: 684, title: 'Broker Filter (n8n)', caption: 'The live n8n workflow behind the Broker Filter. Client URL blurred.' },
      { kind: 'image', src: '/work/lgm-1.webp', w: 739, h: 401, title: 'Outreach campaign map', caption: 'La Growth Machine campaign: branching LinkedIn and email sequences, with LinkedIn voice notes.' },
      { kind: 'image', src: '/work/lgm-2.webp', w: 739, h: 358, title: 'Multi-branch sequences', caption: 'Five parallel paths that react to whether a lead accepts, replies or goes quiet.' },
      { kind: 'image', src: '/work/lgm-3.webp', w: 739, h: 363, title: 'Campaign copy, running', caption: 'The live campaign with its email and LinkedIn message copy.' },
    ],
    flow: {
      title: 'The Broker Filter',
      intro: 'Brokers email Franchise Rocket about a lead in a US city. The workflow reads the email and replies with the best territory that is actually available, without a person in the loop.',
      steps: [
        { k: 'Read', t: 'A broker’s email arrives. n8n pulls out the lead’s city and state.' },
        { k: 'Match', t: 'Live Google Places lookups find the closest city on the franchise’s territory list.' },
        { k: 'Check', t: 'If that territory is open, the broker is told it’s available.' },
        { k: 'Widen', t: 'If not, it searches the list again within a 60-mile radius of the lead.' },
        { k: 'Reply', t: 'n8n emails back the best available location automatically.' },
      ],
    },
  },
  {
    id: 'revl',
    client: 'REVL Training: TeamGames Global',
    industry: 'Fitness franchise',
    url: 'https://revltraining.com/teamgames-global/',
    host: 'revltraining.com',
    embeddable: true,
    cover: '/work/site-revl.webp',
    tags: ['Website', 'Funnel', 'GoHighLevel', 'Automation'],
    role: 'Funnel, website, automations and pipelines',
    summary:
      'A global team-games event for a multi-location training brand. We built the website and funnel, then the GoHighLevel side: Meta lead-form workflows per region that tag each lead, create an opportunity in the right studio’s pipeline stage, log it to a sheet and notify the team.',
    featured: true,
    proofs: [
      { kind: 'image', src: '/work/revl-1.webp', w: 1280, h: 598, title: 'NSW Meta Ads workflow', caption: 'Facebook lead form → tag → branch by nearest studio → opportunity, sheet row, contact update, internal notification.' },
      { kind: 'image', src: '/work/revl-4.webp', w: 1277, h: 609, title: 'QLD Meta Ads workflow', caption: 'The same system for Queensland studios, saved and live.' },
      { kind: 'image', src: '/work/revl-3.webp', w: 1271, h: 586, title: 'Studio-level pipeline', caption: 'One pipeline stage per studio, so every location sees its own leads.' },
      { kind: 'image', src: '/work/revl-2.webp', w: 1280, h: 254, title: 'Pipelines', caption: 'Separate pipelines for each campaign.' },
    ],
  },
  {
    id: 'realiiz',
    client: 'Realiiz',
    industry: 'Websites and AI systems agency',
    url: 'https://realiiz.com/',
    host: 'realiiz.com',
    embeddable: false,
    urlNote: 'Client’s main site',
    cover: '/work/site-realiiz.webp',
    tags: ['Funnel'],
    role: 'ControlSuite™ for Roofers sales funnel',
    summary:
      'A long-form sales funnel for Realiiz’s ControlSuite™ offer, aimed at $5M–$10M roofing companies: hero video, problem and offer sections, a value stack, a feature comparison table and repeated calls to action.',
    featured: true,
    proofs: [
      { kind: 'page', src: '/work/realiiz-funnel.webp', w: 875, h: 8050, title: 'ControlSuite™ for Roofers', caption: 'The full funnel page, top to bottom. Testimonials shown are the client’s own.' },
    ],
  },
  {
    id: 'realise',
    client: 'Realise Business',
    industry: 'Small business advisory',
    url: 'https://www.realise.business/',
    host: 'realise.business',
    embeddable: true,
    cover: '/work/site-realise.webp',
    tags: ['Website', 'Funnel'],
    role: 'Website, plus the N8N Hackathon event funnel',
    summary:
      'Work on the Realise Business website, and a complete event funnel for the N8N Hackathon Revolution 2025: entry form, prize tiers, agenda, sponsor section and sign-up for updates.',
    featured: true,
    proofs: [
      { kind: 'page', src: '/work/realise-hackathon.webp', w: 875, h: 2814, title: 'N8N Hackathon funnel', caption: 'The full event funnel page, top to bottom.' },
    ],
  },
  {
    id: 'ie-cabinets',
    client: 'I&E Cabinets',
    industry: 'Cabinet maker, Los Angeles',
    url: 'https://iecabinets.com/',
    host: 'iecabinets.com',
    embeddable: true,
    cover: '/work/site-iecabinets.webp',
    tags: ['Website', 'GoHighLevel'],
    role: 'Website and GoHighLevel',
    summary:
      'A cabinet manufacturer established in 1981. We worked on the website and set up GoHighLevel so every call and booked appointment from their lead sources lands in one inbox.',
    featured: true,
    proofs: [
      { kind: 'image', src: '/work/ie-cabinets.webp', w: 1277, h: 619, title: 'Unified conversations', caption: 'Calls and booked appointments from their lead provider, all in one GoHighLevel inbox. Customer details blurred.' },
    ],
  },
  {
    id: 'trusted-paws',
    client: 'Trusted Paws Academy',
    industry: 'Dog training franchise',
    url: 'https://trustedpawsacademy.com/',
    host: 'trustedpawsacademy.com',
    embeddable: true,
    cover: '/work/site-trustedpaws.webp',
    tags: ['Website'],
    role: 'The complete website',
    summary: 'The full website for a dog training academy and franchise: packages, team, booking and franchise enquiries.',
    proofs: [],
  },
  {
    id: 'blauer',
    client: 'Blauer Tactical Systems',
    industry: 'Self-defence training and tactical gear',
    url: 'https://blauertactical.com/home',
    host: 'blauertactical.com',
    embeddable: true,
    cover: '/work/site-blauer.webp',
    tags: ['Website'],
    role: 'Website',
    summary: 'Website work for an established self-defence training and tactical gear brand serving agencies and individuals.',
    proofs: [],
  },
  {
    id: 'tradegy',
    client: 'Tradegy (ARC)',
    industry: 'Trading signals',
    url: 'https://tradegy.net/',
    host: 'tradegy.net',
    embeddable: true,
    cover: '/work/site-tradegy.webp',
    tags: ['Website', 'GoHighLevel'],
    role: 'Website and GoHighLevel',
    summary: 'The website and the GoHighLevel account behind a trading-signals platform.',
    proofs: [],
  },
  {
    id: 'ezai',
    client: 'EZAI Agency',
    industry: 'AI agency',
    url: 'https://ezai-agency-a63ebd00f87a1-5d0daecc53fce.webflow.io/home',
    host: 'ezai-agency.webflow.io',
    embeddable: false,
    cover: '/work/site-ezai.webp',
    tags: ['Website', 'Funnel', 'GoHighLevel'],
    role: 'Website and funnel, plus GoHighLevel',
    summary: 'A Webflow website and funnel for an AI agency, connected to GoHighLevel.',
    proofs: [],
  },
  {
    id: 'profit-chasers',
    client: 'Profit Chasers',
    industry: 'Trading community on Whop',
    url: 'https://whop.com/pc-journal/reviews/',
    host: 'whop.com',
    embeddable: true,
    cover: '/work/site-whop.webp',
    tags: ['Website'],
    role: 'Helped build their website',
    summary: 'Helped a 6,800+ member trading community build their website on Whop.',
    proofs: [],
  },
];

export const TAGS: Tag[] = ['Website', 'Funnel', 'GoHighLevel', 'Automation', 'Outreach'];
