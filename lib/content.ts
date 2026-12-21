/**
 * All site copy in one place.
 *
 * Source: condensed from an earlier reference site: services, skills,
 * the 5 moments, problems/fixes, process, engagement models and FAQs, rewritten in
 * Horizon's voice. Deliberately NOT carried over: the original founder's name, bio and
 * photos, client names, testimonials, logos, client counts, years of experience,
 * reply-time promises and the original contact details.
 */
import type { IconName } from '@/components/ui/Icon';

export const hero = {
  eyebrow: 'GoHighLevel, AI & business growth',
  eyebrowNote: 'Helping businesses grow',
  titleA: 'GoHighLevel systems that',
  titleB: 'run your business',
  body: 'Websites and funnels, Meta and Google ads, SEO, CRM, automation and AI follow-up, built inside one GoHighLevel account. One platform, one login, and every lead followed up automatically.',
  pills: [
    { title: 'CRM & Automation', sub: 'Workflows & pipelines', tone: 'blue' },
    { title: 'SEO & Paid Ads', sub: 'Meta · Google · SEO', tone: 'sky' },
    { title: 'Funnels & Websites', sub: 'Built to convert', tone: 'green' },
  ],
  orbit: [
    { icon: 'phone', label: 'Calls' },
    { icon: 'message', label: 'SMS' },
    { icon: 'mail', label: 'Email' },
    { icon: 'calendar', label: 'Calendar' },
    { icon: 'pipeline', label: 'Pipeline' },
    { icon: 'bot', label: 'AI voice' },
  ] as { icon: IconName; label: string }[],
};

export const leak = {
  eyebrow: 'Lead leak check',
  titleA: 'You’re not short of leads.',
  titleB: 'You’re losing control of them.',
  p1: 'You’ve already paid for the ad, the click and the call. Then the phone rings when nobody’s free, the follow-up text never goes out, and the lead books with whoever answered first.',
  p2: 'We build GoHighLevel systems that follow up with every lead, so it doesn’t depend on someone remembering.',
  checks: ['Takes about a minute', 'No sign-up', 'No obligation'],
  values: [
    { title: 'You own it', sub: 'Built in your account, your data' },
    { title: 'Fixed scope', sub: 'Agreed before any work starts' },
    { title: 'Plain-English handover', sub: 'Simple enough to run yourself' },
    { title: 'Free 30-minute call', sub: 'No obligation' },
  ],
  industries: ['Marketing agencies', 'Coaches & consultants', 'Clinics', 'Law firms', 'Home improvement', 'E-commerce', 'Course creators'],
};

export const moments = {
  eyebrow: 'Where leads go cold',
  titleA: 'Every lead passes through',
  titleB: '5 moments.',
  titleC: 'Drop one and the lead goes cold.',
  body: 'Most businesses don’t have a lead problem. They have a follow-up problem. The lead didn’t say no. Nobody got back to them in time, so they went with whoever did.',
  hint: 'Tap a moment to drop it or hold it, and watch what happens to the lead.',
  stages: [
    { icon: 'phone', name: 'Respond' },
    { icon: 'inbox', name: 'Capture' },
    { icon: 'message', name: 'Follow up' },
    { icon: 'calendar', name: 'Book & remind' },
    { icon: 'refresh', name: 'Win back' },
  ] as { icon: IconName; name: string }[],
  held: { title: 'Hold all 5: the lead books itself in.', body: 'A fast reply, follow-up that doesn’t give up, a reminder so they turn up, and a review request afterwards.' },
  dropped: { title: 'Drop one: “Sorry, we’ve gone with someone else.”', body: 'The money you spent getting that lead is gone, and they never told you why.' },
};

export const problems = {
  eyebrow: 'Sound familiar?',
  titleA: 'Here’s where your money',
  titleB: 'is leaking right now',
  body: 'The problems we see in almost every account, and where they lead if nothing changes. Flip a card to see how it gets fixed.',
  items: [
    { icon: 'megaphone', problem: 'Paying for ads, then nobody follows up', cost: 'Your ad spend keeps rising while bookings stay flat.', fix: 'Ad leads get an instant reply and a follow-up sequence that keeps going until they answer.' },
    { icon: 'mail', problem: 'Plain emails that look like everyone else’s', cost: 'Your offers get ignored and blend into the inbox.', fix: 'Branded, personalised email templates that look right on any phone.' },
    { icon: 'ban', problem: 'Emailing people who marked you as spam', cost: 'Your domain gets flagged and even good customers stop seeing your emails.', fix: 'Unsubscribes, bounces and complaints are removed automatically.' },
    { icon: 'phone', problem: 'Missed calls that never get a reply', cost: 'Callers ring the next business on Google.', fix: 'Missed-call text-back and an AI voice agent that picks up when you can’t.' },
    { icon: 'layers', problem: 'Leads scattered across inboxes and spreadsheets', cost: 'Hot leads go cold before anyone notices them.', fix: 'One GoHighLevel pipeline with instant alerts for every new lead.' },
    { icon: 'calendar', problem: 'People book, then don’t turn up', cost: 'Empty slots in your calendar every week.', fix: 'Automatic SMS and email confirmations and reminders.' },
    { icon: 'refresh', problem: 'Old leads and past customers forgotten', cost: 'Leads you already paid for sit unused.', fix: 'Win-back campaigns and review requests that run on their own.' },
    { icon: 'clock', problem: 'Doing it all by hand', cost: 'Hours every week spent chasing people.', fix: 'Automations take care of the routine follow-up so your team only handles warm leads.' },
  ] as { icon: IconName; problem: string; cost: string; fix: string }[],
};

export const system = {
  eyebrow: 'How we fix it',
  titleA: 'One system that holds',
  titleB: 'all 5 moments',
  body: 'Your website, forms, calls, texts, emails, calendar, pipeline and ads in one GoHighLevel account, with automation doing the chasing.',
  steps: [
    { title: 'Respond: every enquiry answered in minutes', body: 'Missed-call text-back, instant SMS and email replies, and an AI voice agent that picks up when your team can’t.' },
    { title: 'Capture: every lead in one place', body: 'Forms, calls, ads and chats go straight into your CRM, with instant alerts to your team on WhatsApp, Slack or email.' },
    { title: 'Follow up: until they answer', body: 'Nurture sequences across SMS, email, WhatsApp and AI voice that keep going until the lead replies or books.' },
    { title: 'Book & remind: they turn up', body: 'Booking calendars, automatic reminders and a pipeline where you can see every lead’s stage at a glance.' },
    { title: 'Win back: nothing wasted', body: 'Old leads reactivated, review requests after every job, and reporting dashboards that show what’s working.' },
  ],
  hub: [
    { icon: 'globe', label: 'Websites & Funnels', step: 1 },
    { icon: 'meta', label: 'Meta Ads', step: 0 },
    { icon: 'search', label: 'Google Ads', step: 0 },
    { icon: 'trend', label: 'SEO', step: 1 },
    { icon: 'pipeline', label: 'CRM & Pipelines', step: 1 },
    { icon: 'zap', label: 'Workflows & AI', step: 2 },
    { icon: 'mail', label: 'Email & SMS', step: 2 },
    { icon: 'calendar', label: 'Calendars & Booking', step: 3 },
    { icon: 'chart', label: 'Reporting', step: 4 },
  ] as { icon: IconName; label: string; step: number }[],
};

/** Home page: the six core services, as on the reference home page. */
export const coreServices = [
  { n: '01', cat: 'Foundation', icon: 'building', title: 'Full Agency Setup', body: 'Sub-accounts, snapshots, users and account structure built from zero, so every client launches the same proven way.', out: 'A clean account your team runs daily', href: '/services#gohighlevel-systems' },
  { n: '02', cat: 'Automation', icon: 'zap', title: 'Workflows & AI Follow-up', body: 'Missed-call text-back, nurture sequences, AI voice calls and review requests that react to what each lead does.', out: 'Follow-up that runs when you can’t', href: '/services#ai-automation' },
  { n: '03', cat: 'Acquisition', icon: 'funnel', title: 'Funnels & Websites', body: 'Sales pages, application funnels, membership sites and booking flows built in GoHighLevel and connected to your pipeline.', out: 'Visitors turned into booked calls', href: '/services#funnels' },
  { n: '04', cat: 'Sales', icon: 'pipeline', title: 'Pipelines & Appointments', body: 'Every lead as an opportunity in a stage you can see, with calendars, reminders and dashboards that show how deals move.', out: 'Nothing forgotten between stages', href: '/services#gohighlevel-systems' },
  { n: '05', cat: 'Outreach', icon: 'mail', title: 'Email & SMS Campaigns', body: 'Branded email templates and SMS campaigns, mapped to where each lead actually sits in your pipeline.', out: 'The right message at the right time', href: '/services#email-sms' },
  { n: '06', cat: 'US texting', icon: 'shield', title: 'A2P 10DLC Verification', body: 'Texting US customers? Brand and campaign registration prepared to US carrier rules. Not needed for UK-only texting.', out: 'Texts delivered, not blocked', href: '/services#a2p' },
] as { n: string; cat: string; icon: IconName; title: string; body: string; out: string; href: string }[];

/** Services page: the full list (reference /services). */
export const services = [
  {
    id: 'gohighlevel-systems', n: '01', tag: 'CRM, pipelines & automation', title: 'GoHighLevel Systems', icon: 'pipeline',
    body: 'A full GoHighLevel setup that captures, tracks and follows up every lead automatically, from a single sub-account to a white-label agency with snapshots.',
    includes: ['Agency setup, sub-accounts and snapshots', 'CRM with custom fields and tags', 'Sales pipelines and dashboards', 'Calendars and reminders', 'Workflows with missed-call text-back', 'Ongoing support'],
    bestFor: 'Agencies and service businesses that want one system for every lead.',
  },
  {
    id: 'ai-automation', n: '02', tag: 'AI calls, chat & smart follow-up', title: 'AI Automation & Voice', icon: 'bot',
    body: 'AI that answers, qualifies and follows up with leads around the clock, then hands warm leads to your team.',
    includes: ['AI voice agents for follow-up calls', 'Conversation AI for SMS and chat', 'Reply-based branching workflows', 'Qualification and booking', 'Hand-off to your team', 'Testing and tuning'],
    bestFor: 'Businesses with more leads than time to call them back.',
  },
  {
    id: 'websites', n: '03', tag: 'Fast, modern, mobile-first sites', title: 'Website Development', icon: 'globe',
    body: 'Professional sites that look right on every device and turn visitors into enquiries, built in GoHighLevel or custom-coded.',
    includes: ['Business and personal brand sites', 'Custom-coded or GoHighLevel-built', 'Fast, mobile-first pages', 'Forms and booking integration', 'Custom domain and DNS setup', 'Copy layout and on-page SEO basics'],
    bestFor: 'Businesses that need a credible site that brings in leads.',
  },
  {
    id: 'funnels', n: '04', tag: 'Pages built to convert', title: 'Funnels & Landing Pages', icon: 'funnel',
    body: 'Sales pages, opt-in funnels, application and assessment funnels and membership areas, each mapped to a pipeline.',
    includes: ['Lead magnet funnels', 'Sales and booking pages', 'Application funnels', 'Membership and course areas', 'Order forms and upsells', 'Split testing'],
    bestFor: 'Coaches, consultants and offers sold through calls or online.',
  },
  {
    id: 'meta-ads', n: '05', tag: 'Facebook & Instagram advertising', title: 'Meta Ads', icon: 'meta',
    body: 'Campaigns aimed at booked calls and paying customers rather than likes, with tracking connected to your follow-up.',
    includes: ['Strategy and audience research', 'Creative and copy direction', 'Lead form and landing page campaigns', 'Pixel and Conversions API tracking', 'Retargeting and lookalike audiences', 'Weekly optimisation and reporting'],
    bestFor: 'Local and service businesses ready to invest in growth.',
  },
  {
    id: 'google-ads', n: '06', tag: 'Search, Maps & YouTube', title: 'Google Ads', icon: 'search',
    body: 'Ads that appear when people search for what you offer, with conversion tracking that shows which keywords earn revenue.',
    includes: ['Keyword research and account structure', 'Search and local service campaigns', 'Ad copy and extensions', 'Conversion and call tracking', 'Negative keywords and bid management', 'Monthly reports'],
    bestFor: 'Businesses whose customers search on Google before buying.',
  },
  {
    id: 'seo', n: '07', tag: 'Search engine optimisation', title: 'SEO', icon: 'trend',
    body: 'Long-term Google visibility without paying for every click.',
    includes: ['Audit and technical fixes', 'Keyword research and site structure', 'On-page optimisation', 'Google Business Profile and local SEO', 'Content planning', 'Ranking and traffic reporting'],
    bestFor: 'Businesses that want steady organic leads over time.',
  },
  {
    id: 'email-sms', n: '08', tag: 'Campaigns, nurture & reviews', title: 'Email & SMS Marketing', icon: 'mail',
    body: 'Branded email and SMS campaigns that reach each lead at the right moment.',
    includes: ['Branded templates', 'Nurture and welcome sequences', 'SMS broadcasts', 'Appointment reminders', 'Review request automation', 'Re-engagement campaigns'],
    bestFor: 'Businesses with lists of past leads and customers.',
  },
  {
    id: 'a2p', n: '09', tag: 'For US texting', title: 'A2P 10DLC Registration', icon: 'shield',
    body: 'Brand and campaign registration prepared to US carrier rules, so your texts are delivered instead of blocked. UK-only businesses don’t need it.',
    includes: ['Business details matched to EIN records', 'Campaign use case and sample messages', 'Opt-in, privacy and terms pages', 'Submission and status tracking', 'Resubmissions until approved', 'Deliverability guidance'],
    bestFor: 'Anyone sending business SMS to US numbers.',
  },
] as { id: string; n: string; tag: string; title: string; icon: IconName; body: string; includes: string[]; bestFor: string }[];

export const capabilities = {
  eyebrow: 'Technical capabilities',
  titleA: 'Everything needed',
  titleB: 'to hold all 5 moments',
  body: 'The tools that answer, capture, chase, book and win back your leads, all set up inside your GoHighLevel account.',
  groups: [
    { name: 'CRM & Data', items: [['GoHighLevel CRM', 'Core platform'], ['Sub-accounts & Snapshots', 'Account structure'], ['Custom Fields & Values', 'Data setup'], ['Tags & Smart Lists', 'Segmentation'], ['Pipelines & Opportunities', 'Stage mapping'], ['Calendars & Bookings', 'Appointment setup']] },
    { name: 'Automation', items: [['Workflow Automation', 'Triggers & actions'], ['If/Else Branching', 'Conditional logic'], ['Missed-Call Text-Back', 'Instant response'], ['Nurture Sequences', 'Multi-step follow-up'], ['Webhooks & Zapier', 'Integrations'], ['Review Requests', 'Reputation']] },
    { name: 'AI Solutions', items: [['AI Voice Agents', 'Automated calls'], ['Conversation AI', 'SMS & chat replies'], ['Reply-Based Routing', 'Intent handling'], ['Lead Qualification', 'Booking hand-off']] },
    { name: 'Web & Funnels', items: [['Funnels & Landing Pages', 'Lead capture'], ['Websites', 'GoHighLevel & custom-coded'], ['Forms & Surveys', 'Data capture'], ['Membership Sites', 'Member access'], ['HTML / CSS / JS', 'Custom builds'], ['Domains & DNS', 'Setup & config']] },
    { name: 'Marketing & Ads', items: [['Meta Ads', 'Facebook & Instagram'], ['Google Ads', 'Search & local'], ['SEO', 'Organic visibility'], ['Conversion Tracking', 'Pixel, CAPI, GA4']] },
    { name: 'Email & SMS', items: [['Email Templates', 'Merge fields'], ['SMS Campaigns', 'Broadcasts'], ['Appointment Reminders', 'No-show reduction'], ['Re-engagement', 'Win-back flows']] },
    { name: 'Compliance & Reporting', items: [['A2P 10DLC Registration', 'SMS deliverability'], ['Opt-in & Privacy Pages', 'Carrier compliance'], ['Pipeline Dashboards', 'Deal tracking'], ['Reporting', 'Performance insight']] },
  ],
  platforms: ['GoHighLevel', 'Zapier', 'Webhooks', 'Meta Ads', 'Meta Pixel & CAPI', 'Google Ads', 'Google Analytics 4', 'A2P 10DLC'],
};

export const ways = {
  eyebrow: 'Ways to work together',
  titleA: 'Start fresh, or fix',
  titleB: 'what you’ve got.',
  body: 'Whether you need a full GoHighLevel system built from scratch or the account you already have fixed and improved, the work is shaped around where your leads are leaking.',
  options: [
    {
      tag: 'One-off project', icon: 'globe', title: 'Done-For-You Build', tone: 'blue',
      who: 'For businesses new to GoHighLevel, agencies launching a white-label setup, or anyone whose current setup isn’t working.',
      points: ['Audit, system map, build and full testing', 'Pipelines, calendars, funnels and pages', 'Automated follow-up and reminders', 'Fixed scope and price agreed before work starts'],
      models: ['Defined project scope', 'One-time project fee', 'Optional ongoing support'],
      price: 'Fixed price, agreed up front',
    },
    {
      tag: 'Monthly', icon: 'layers', title: 'Ongoing Systems Support', tone: 'green',
      who: 'For agencies and businesses already on GoHighLevel who want it kept healthy and improving.',
      points: ['CRM clean-up and new automations', 'Fixes, health checks and integrations', 'Campaigns, templates and reporting', 'Scope agreed up front, regular updates'],
      models: ['Monthly support', 'Hourly tasks', 'Ongoing optimisation'],
      price: 'Monthly plan',
    },
  ] as { tag: string; icon: IconName; title: string; tone: 'blue' | 'green'; who: string; points: string[]; models: string[]; price: string }[],
  getTitle: 'Built, tested and handed over.',
  get: [
    { icon: 'search', title: 'Lead leak audit' },
    { icon: 'map', title: 'System map before any build' },
    { icon: 'key', title: 'Built in your own account' },
    { icon: 'check', title: 'Tested end to end' },
    { icon: 'hand', title: 'Simple enough to run yourself' },
    { icon: 'life', title: 'Support after launch' },
  ] as { icon: IconName; title: string }[],
};

export const process = {
  eyebrow: 'How we approach every project',
  titleA: '5 stages to an',
  titleB: 'automated business system',
  body: 'Automation should solve real business problems, not add complexity.',
  steps: [
    { icon: 'search', title: 'Audit', body: 'A short teardown of where your leads drop off today, and what that costs.' },
    { icon: 'map', title: 'Map', body: 'Pipeline, automations and funnels planned and agreed before anything is built.' },
    { icon: 'build', title: 'Build', body: 'The full GoHighLevel setup, built inside your own account.' },
    { icon: 'rocket', title: 'Launch', body: 'Tested end to end, then switched on, with a plain-English handover.' },
    { icon: 'life', title: 'Support', body: 'Ongoing tuning as your lead volume and offers change.' },
  ] as { icon: IconName; title: string; body: string }[],
};

/**
 * Work showcase. These are example build TYPES with placeholder previews.
 * Replace `image` with Horizon's own screenshots (put files in /public/work/).
 */
export interface WorkItem {
  id: string;
  kind: 'Workflow' | 'Website' | 'Pipeline' | 'Dashboard' | 'Email' | 'Video';
  filter: 'Workflows & AI' | 'Websites & Funnels' | 'Pipelines & CRM' | 'Email Templates' | 'Video';
  title: string;
  summary: string;
  see: string[];
  skills: string[];
  image?: string;
}
export const work: WorkItem[] = [
  { id: 'ai-outbound', kind: 'Workflow', filter: 'Workflows & AI', title: 'AI outbound campaign', summary: 'Outbound follow-up that mixes SMS, email and AI voice calls. It waits for each reply, branches on what the lead says, and stops the moment they book.', see: ['Trigger', 'SMS & email', 'AI call', 'Timeouts', 'Exit on booking'], skills: ['AI voice', 'SMS', 'Email', 'Branching'] },
  { id: 'email-nurture', kind: 'Workflow', filter: 'Workflows & AI', title: 'Email nurture with engagement branches', summary: 'A nurture sequence that tags leads by what they open and click, and respects Do Not Disturb automatically.', see: ['Tag added', 'Email sequence', 'Open / click branch', 'DND handling'], skills: ['Email', 'Tags', 'DND'] },
  { id: 'assessment-funnel', kind: 'Website', filter: 'Websites & Funnels', title: 'Assessment funnel with booking', summary: 'A short qualifying assessment that scores visitors, offers a discovery call and drops every lead into the pipeline.', see: ['Landing page', 'Assessment', 'Booking calendar', 'Pipeline entry'], skills: ['Website', 'Funnel', 'Booking'] },
  { id: 'membership', kind: 'Website', filter: 'Websites & Funnels', title: 'Membership site with sales funnel', summary: 'A sales funnel that hands buyers straight into a members’ area, with access granted automatically.', see: ['Sales page', 'Order form', 'Member area'], skills: ['Website', 'Membership', 'Funnel'] },
  { id: 'pipeline', kind: 'Pipeline', filter: 'Pipelines & CRM', title: 'Sales pipeline with linked conversations', summary: 'Every lead as an opportunity in a clear stage, with its calls, texts and emails attached to the deal.', see: ['Stages', 'Opportunities', 'Conversations', 'Alerts'], skills: ['Pipelines', 'CRM'] },
  { id: 'dashboard', kind: 'Dashboard', filter: 'Pipelines & CRM', title: 'Pipeline reporting dashboard', summary: 'A dashboard showing how many leads come in, where they stall and what’s closing.', see: ['Lead sources', 'Stage conversion', 'Won value'], skills: ['Dashboards', 'Reporting'] },
  { id: 'emails', kind: 'Email', filter: 'Email Templates', title: 'Branded email templates', summary: 'A consultation offer, an appointment reminder and a review request, branded and personalised with merge fields.', see: ['Offer email', 'Reminder', 'Review request'], skills: ['Email', 'Merge fields'] },
];

export const founder = {
  eyebrow: 'About Horizon',
  titleA: 'We don’t just build pages.',
  titleB: 'We build the system behind them.',
  intro: 'Horizon started from one idea: most businesses don’t need more leads, they need to stop losing the ones they’ve got. Everything we build lives inside one GoHighLevel account (your website and funnels, ads, SEO, CRM, automation and AI follow-up), so following up never depends on someone remembering.',
  cards: [
    { icon: 'pipeline', title: 'CRM & Pipelines', body: 'GoHighLevel setup, contact organisation and opportunity stage mapping.' },
    { icon: 'zap', title: 'Workflow Automation', body: 'Triggers, conditions and multi-channel follow-up that run reliably.' },
    { icon: 'bot', title: 'AI Voice & Follow-up', body: 'AI calls, SMS and email that react to every reply.' },
    { icon: 'shield', title: 'SMS That Gets Delivered', body: 'UK and US texting set up properly, including A2P registration for US numbers.' },
  ] as { icon: IconName; title: string; body: string }[],
};

export const about = {
  mission: 'Stop businesses losing the leads they’ve already paid for: replace manual chasing with automation, and leave owners with an account they understand and control.',
  vision: 'Automated operations for every growing business, a go-to systems partner for agencies, and long-term relationships rather than one-off builds.',
  commitments: [
    { title: 'Results over busywork', body: 'Every automation has to stop a lead going cold or save real time.' },
    { title: 'Full transparency', body: 'You see the plan, the scope and the price before anything is built.' },
    { title: 'Tested before launch', body: 'Every workflow, form and reminder is run end to end before it goes live.' },
    { title: 'End-to-end systems', body: 'Website, ads, CRM and follow-up designed to work as one.' },
    { title: 'Set up for your market', body: 'Texting rules, time zones and bookings configured for where your customers are.' },
    { title: 'Support after launch', body: 'Clear communication, and help when your volume or offers change.' },
  ],
  approach: [
    { title: 'Audit', body: 'Find where leads drop off.' },
    { title: 'Map', body: 'Plan the pipeline and automations.' },
    { title: 'Build', body: 'Set it up in your account.' },
    { title: 'Test', body: 'Run every path before launch.' },
    { title: 'Support', body: 'Tune it as you grow.' },
  ],
  outcomes: ['Missed calls answered with an instant text', 'Every lead in one pipeline', 'Automated follow-up across SMS, email and AI voice', 'Reminders that cut no-shows', 'Review requests after every job'],
};

export const reviews = {
  eyebrow: 'Our promises',
  titleA: 'What you can hold us to.',
  titleB: '',
  body: 'We’re a young studio, so instead of borrowed praise, here’s what every client gets in writing. Client reviews will be added here as projects are completed.',
};
/** Shown while reviewList is empty. Keep these in line with the FAQ and contact page. */
export const promises: { icon: IconName; title: string; body: string }[] = [
  { icon: 'calendar', title: 'A free 30-minute call', body: 'We look at where your leads are slipping through and what to fix first. No obligation.' },
  { icon: 'key', title: 'Fixed scope, fixed price', body: 'You see the plan and the price before anything is built. No surprise invoices.' },
  { icon: 'clock', title: 'A reply within one working day', body: 'Every message to info@horizontechnovations.co.uk gets a real answer, fast.' },
  { icon: 'shield', title: 'Tested before launch', body: 'Every workflow, form and reminder is run end to end before it goes live.' },
  { icon: 'check', title: 'You own everything', body: 'Built in your own account. The domains, data and automations stay yours.' },
];
/** Add real, approved reviews here; they replace the placeholders. Leave rating out unless the client gave one. */
export interface Review { quote: string; name: string; company?: string; role?: string; photo?: string; rating?: number; video?: string }
export const reviewList: Review[] = [];
/** Path to a real testimonial video in /public (e.g. '/video/reviews.mp4'). Null shows the placeholder. */
export const reviewVideo: string | null = null;

export const faqs = [
  { q: 'I’ve already paid someone to set up GoHighLevel and it didn’t work.', a: 'That’s common. Every project starts with an audit, and fixes are made inside your existing account, so what you’ve already paid for isn’t wasted.' },
  { q: 'I’m not technical.', a: 'You get a plain-English handover. Day to day, you move leads with a click while the automations run in the background.' },
  { q: 'Will I lose control of my account?', a: 'No. Everything is built in your account, and you keep ownership of the account, domains and data. We’re added as a user, so you never share your main login.' },
  { q: 'How long will it take?', a: 'GoHighLevel builds and websites usually go live within a few weeks, on a timeline agreed before work starts. Ads and SEO start right away and improve over several months.' },
  { q: 'Do I need GoHighLevel to work with you?', a: 'No. Ads, SEO and websites work on their own, though most clients connect them to GoHighLevel so every lead is followed up.' },
  { q: 'Can I combine several services?', a: 'Yes. A common setup is ads or SEO bringing leads in, a site or funnel capturing them, and GoHighLevel following up.' },
  { q: 'Do you work with UK and US businesses?', a: 'Yes. Calls are booked in your time zone, and texting is set up for your market, including A2P 10DLC registration for US numbers.' },
  { q: 'What will it cost?', a: 'It depends on what you need. Builds have a fixed scope and price agreed up front; ongoing support is a monthly plan. Pricing is worked out on a free call, with no obligation.' },
];

export const contactOptions = {
  roles: ['Agency / Established Business', 'Small Business Owner', 'Coach / Consultant', 'Other'],
  services: ['Full GoHighLevel System', 'GHL Website or Funnel', 'CRM, Pipelines & Automation', 'AI Follow-up & Voice Agents', 'Meta or Google Ads (in GHL)', 'SEO', 'Email & SMS Campaigns', 'A2P 10DLC (US texting)', 'Ongoing GHL Support', 'Not sure yet'],
};

/* =====================================================================
   v3 narrative: Horizon's own structure. The reference site's content
   (services, 5 moments, problems, process, models, FAQs) is regrouped
   into chapters; none of its section order or layout is reused.
   ===================================================================== */

export const signal = {
  kicker: 'GoHighLevel · AI automation · Growth systems',
  lineA: 'Every lead,',
  lineB: 'followed up.',
  body: 'Horizon builds GoHighLevel systems (CRM, workflow automation, AI voice, funnels, email, SMS and ads) that answer, chase, book and win back every lead, automatically.',
};

/** Chapter index shown on the right edge of the home page. */
export const chapters = [
  { id: 'signal', n: '00', label: 'Signal' },
  { id: 'leak', n: '01', label: 'The leak' },
  { id: 'moments', n: '02', label: 'Five moments' },
  { id: 'system', n: '03', label: 'The system' },
  { id: 'capabilities', n: '04', label: 'Capabilities' },
  { id: 'ways', n: '05', label: 'Two ways in' },
  { id: 'method', n: '06', label: 'Method' },
  { id: 'work', n: '07', label: 'Work' },
  { id: 'founder', n: '08', label: 'Founder' },
  { id: 'voices', n: '09', label: 'Reviews' },
  { id: 'questions', n: '10', label: 'Questions' },
];

export const leakV3 = {
  statement: 'Most leads don’t say no.',
  statement2: 'They just never hear back.',
  body: 'You paid for the ad, the click and the call. Then the phone rang when nobody was free, the follow-up never went out, and the lead booked with whoever answered first. Run your own numbers.',
};

/**
 * The 5 moments, each carrying the reference's problems that belong to it
 * and the fix Horizon builds for that moment.
 */
export const fiveMoments = [
  {
    name: 'Respond', icon: 'phone',
    leak: ['Missed calls that never get a reply', 'Paying for ads, then nobody follows up'],
    cost: 'Callers ring the next business on Google, and ad spend rises while bookings stay flat.',
    fix: 'Missed-call text-back, instant SMS and email replies, and an AI voice agent that picks up when your team can’t.',
    tools: ['Missed-call text-back', 'AI voice agent', 'Instant replies'],
  },
  {
    name: 'Capture', icon: 'inbox',
    leak: ['Leads scattered across inboxes and spreadsheets'],
    cost: 'Hot leads go cold before anyone notices them.',
    fix: 'Forms, calls, ads and chats land in one GoHighLevel pipeline, with instant alerts to your team on WhatsApp, Slack or email.',
    tools: ['One pipeline', 'Instant alerts', 'Forms & tracking'],
  },
  {
    name: 'Follow up', icon: 'message',
    leak: ['Plain emails that look like everyone else’s', 'Emailing people who marked you as spam', 'Doing it all by hand'],
    cost: 'Offers get ignored, your domain gets flagged, and hours go into chasing people.',
    fix: 'Nurture across SMS, email, WhatsApp and AI voice that keeps going until the lead replies, with branded templates and automatic removal of unsubscribes, bounces and complaints.',
    tools: ['Nurture sequences', 'Branded templates', 'List hygiene'],
  },
  {
    name: 'Book & remind', icon: 'calendar',
    leak: ['People book, then don’t turn up'],
    cost: 'Empty slots in your calendar every week.',
    fix: 'Booking calendars, automatic SMS and email confirmations and reminders, and a pipeline that shows every lead’s stage at a glance.',
    tools: ['Calendars', 'Reminders', 'Stage view'],
  },
  {
    name: 'Win back', icon: 'refresh',
    leak: ['Old leads and past customers forgotten'],
    cost: 'Leads you already paid for sit unused.',
    fix: 'Reactivation campaigns, review requests after every job, and reporting dashboards that show what’s working.',
    tools: ['Reactivation', 'Review requests', 'Dashboards'],
  },
] as { name: string; icon: IconName; leak: string[]; cost: string; fix: string; tools: string[] }[];

export const method = [
  { word: 'Audit', body: 'A short teardown of where your leads drop off today, and what that costs.' },
  { word: 'Map', body: 'Pipeline, automations and funnels planned and agreed before anything is built.' },
  { word: 'Build', body: 'The full GoHighLevel setup, built inside your own account. You keep ownership of the account, domains and data.' },
  { word: 'Launch', body: 'Every path tested end to end, then switched on, with a plain-English handover.' },
  { word: 'Support', body: 'Ongoing tuning as your lead volume and offers change.' },
];

/* =====================================================================
   v4: plain-language layer for business owners. The detailed service
   data above is unchanged; this adds the "what it means for you" framing.
   ===================================================================== */

export const heroV4 = {
  eyebrow: 'GoHighLevel systems · AI follow-up · Websites & ads',
  title: 'Never lose another lead.',
  body: 'Horizon builds your website, CRM and automatic follow-up inside one GoHighLevel account, so every enquiry gets answered, chased and booked without anyone having to remember.',
  trust: ['You own everything we build', 'Fixed price, agreed up front', 'Plain-English handover'],
  feed: [
    { icon: 'phone', title: 'Missed call', note: 'Text reply sent automatically' },
    { icon: 'inbox', title: 'New website enquiry', note: 'Added to your pipeline, team alerted' },
    { icon: 'calendar', title: 'Appointment booked', note: 'Reminders scheduled by SMS & email' },
    { icon: 'star', title: 'Job complete', note: 'Review request sent' },
  ] as { icon: IconName; title: string; note: string }[],
};

export const whatWeDo = {
  statementA: 'We build the system that',
  statementB: 'answers, follows up and books your leads',
  statementC: 'automatically.',
  body: 'Most businesses don’t need more leads. They need to stop losing the ones they already pay for. We set everything up inside one GoHighLevel account (your website, forms, calls, texts, emails, calendar and ads) and connect it so nothing slips through.',
  outcomes: [
    { icon: 'phone', title: 'Every enquiry answered in minutes', body: 'Missed calls get an instant text. An AI assistant can pick up when your team can’t.' },
    { icon: 'inbox', title: 'Every lead in one place', body: 'Calls, forms, ads and chats land in one pipeline, and your team is alerted straight away.' },
    { icon: 'message', title: 'Follow-up that never forgets', body: 'Texts, emails and calls go out on schedule until the lead replies or books.' },
    { icon: 'calendar', title: 'Fuller calendar, fewer no-shows', body: 'Online booking, automatic reminders, and old leads won back with review requests and offers.' },
  ] as { icon: IconName; title: string; body: string }[],
};

/** Services grouped by the business goal they serve (ids refer to `services`). */
export const serviceGroups = [
  { id: 'leads', name: 'Get more leads', line: 'Be found by the people already looking for what you sell.', ids: ['meta-ads', 'google-ads', 'seo'] },
  { id: 'convert', name: 'Turn visitors into enquiries', line: 'Pages that load fast, explain clearly and make it easy to get in touch.', ids: ['websites', 'funnels'] },
  { id: 'follow', name: 'Follow up and close, automatically', line: 'The system that answers, chases, books and reminds, so nothing depends on memory.', ids: ['gohighlevel-systems', 'ai-automation', 'email-sms'] },
  { id: 'comply', name: 'Stay compliant', line: 'Make sure your business texts are actually delivered.', ids: ['a2p'] },
];

/** One plain-English line per service, for business owners. */
export const plain: Record<string, string> = {
  'gohighlevel-systems': 'One system that tracks every lead and follows up for you.',
  'ai-automation': 'An assistant that replies, qualifies and books leads around the clock.',
  websites: 'A professional site that works on every phone and brings in enquiries.',
  funnels: 'Focused pages that turn ad clicks and visitors into booked calls.',
  'meta-ads': 'Facebook & Instagram ads aimed at booked calls, not likes.',
  'google-ads': 'Show up on Google when people search for what you offer.',
  seo: 'Rank higher on Google without paying for every click.',
  'email-sms': 'Branded emails and texts that reach each lead at the right moment.',
  a2p: 'The US registration that stops your business texts being blocked.',
};

export const problemsV4 = {
  title: 'Where the money is leaking',
  body: 'You’ve paid for the ad, the click and the call. Then the phone rings when nobody’s free, the follow-up never goes out, and the lead books with whoever answered first.',
};
