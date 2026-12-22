/**
 * Search landing pages: one page per service, industry and case study.
 * Rules: only claim what Horizon offers and what the portfolio shows.
 * No invented results, prices, clients or statistics. Industry pages describe how
 * a system would be set up; they don't claim past clients in that industry unless one exists.
 */
import type { IconName } from '@/components/ui/Icon';

export interface Landing {
  slug: string;
  kind: 'service' | 'industry' | 'case';
  /** Browser-tab / search result title (site name is appended automatically). */
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  lead: string;
  /** "The problem" section. */
  problemTitle: string;
  problems: { t: string; d: string }[];
  /** "What we build" section. */
  buildTitle: string;
  buildIntro: string;
  builds: { icon: IconName; t: string; d: string }[];
  /** Step-by-step flow. */
  stepsTitle: string;
  steps: { t: string; d: string }[];
  /** Related real projects (ids from lib/portfolio.ts) with why they're relevant. */
  proof?: { id: string; why: string }[];
  faqs: { q: string; a: string }[];
  /** Pre-filled service on the contact form. */
  contactService: string;
  related: string[];
  ctaTitle: string;
  /** Case studies only. */
  client?: { name: string; url: string; industry: string; role: string };
  results?: string[];
}

export const landings: Landing[] = [
  /* ---------------- SERVICES ---------------- */
  {
    slug: 'gohighlevel-crm',
    kind: 'service',
    metaTitle: 'GoHighLevel CRM Setup, Automation & Management',
    metaDescription: 'GoHighLevel CRM setup and management for UK and US businesses: pipelines, calendars, workflows, missed-call text-back and reporting, built in your own account by Horizon Technovations.',
    kicker: 'GoHighLevel CRM',
    h1: 'GoHighLevel set up properly, so every lead gets followed up.',
    lead: 'We build and manage GoHighLevel accounts that capture every enquiry, move it through a clear pipeline and follow up automatically, whether you’re starting fresh or fixing a setup that never quite worked.',
    problemTitle: 'Why most GoHighLevel accounts underperform',
    problems: [
      { t: 'Bought it, never finished it', d: 'The account was opened, a few automations were switched on, and the rest was left half-built.' },
      { t: 'Leads in five places', d: 'Form fills, calls, ad leads and DMs land in different inboxes, so nobody has the full picture.' },
      { t: 'No follow-up after day one', d: 'A lead gets one message, then goes quiet. Most sales are lost in that gap.' },
      { t: 'No idea what’s working', d: 'Without pipelines and reporting set up, you can’t see which source brings in paying customers.' },
    ],
    buildTitle: 'What a Horizon GoHighLevel build includes',
    buildIntro: 'Everything is built inside your own account. You keep ownership of the account, the data and the domains.',
    builds: [
      { icon: 'pipeline', t: 'Pipelines and stages', d: 'A clear path from new enquiry to won job, with stages that match how you actually sell.' },
      { icon: 'calendar', t: 'Calendars and booking', d: 'Online booking, confirmations and reminders, so fewer appointments are missed.' },
      { icon: 'zap', t: 'Workflows and automations', d: 'Instant replies, follow-up sequences, tagging and hand-offs that run without anyone remembering.' },
      { icon: 'phone', t: 'Missed-call text-back', d: 'Anyone whose call you miss gets a text straight away, so the conversation keeps going.' },
      { icon: 'message', t: 'One inbox', d: 'Calls, SMS, email, web chat and social messages in a single conversations view.' },
      { icon: 'chart', t: 'Dashboards and reporting', d: 'See where leads come from, where they stall and what turns into revenue.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      { t: 'Audit', d: 'We look at your current setup (or lack of one) and where leads are being lost.' },
      { t: 'Plan', d: 'You get a written plan with a fixed scope and price before anything is built.' },
      { t: 'Build', d: 'We set up pipelines, calendars, workflows and integrations inside your account.' },
      { t: 'Test', d: 'Every form, workflow and reminder is run end to end before it goes live.' },
      { t: 'Hand over and support', d: 'A plain-English walkthrough, then optional monthly support as you grow.' },
    ],
    proof: [
      { id: 'revl', why: 'Region-by-region Meta lead workflows that route every lead to the right studio’s pipeline.' },
      { id: 'ie-cabinets', why: 'GoHighLevel set up as one inbox for every call and booked appointment.' },
      { id: 'franchise-rocket', why: 'GoHighLevel behind a franchise recruitment funnel and outreach system.' },
    ],
    faqs: [
      { q: 'Can you fix a GoHighLevel account someone else set up?', a: 'Yes. Every project starts with an audit, and fixes are made inside your existing account, so what you’ve already paid for isn’t wasted.' },
      { q: 'Do I need to buy GoHighLevel first?', a: 'You can, or we can help you choose the right plan. Either way the account is yours.' },
      { q: 'Will I lose control of my account?', a: 'No. We’re added as a user, so you never share your main login, and you keep ownership of everything.' },
      { q: 'How long does a build take?', a: 'Most builds go live within a few weeks, on a timeline agreed before work starts.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['missed-call-text-back', 'ai-receptionist', 'home-services'],
    ctaTitle: 'Want GoHighLevel working the way it should?',
  },
  {
    slug: 'ai-receptionist',
    kind: 'service',
    metaTitle: 'AI Receptionist & AI Voice Agents for Small Businesses',
    metaDescription: 'An AI receptionist that answers calls and messages, qualifies enquiries and books appointments around the clock, then hands warm leads to your team. Built by Horizon Technovations.',
    kicker: 'AI receptionist',
    h1: 'An AI receptionist that answers when you can’t.',
    lead: 'Calls after hours, during jobs and at lunchtime are often the ones that go to a competitor. An AI receptionist answers, asks the right questions, books the appointment and passes warm leads to your team.',
    problemTitle: 'Where enquiries slip away',
    problems: [
      { t: 'Calls during busy hours', d: 'When the team is with customers or on site, the phone rings out.' },
      { t: 'Evenings and weekends', d: 'Many people enquire outside office hours and simply call the next business on the list.' },
      { t: 'Slow replies to messages', d: 'A web chat or SMS left for hours is often a lead lost.' },
      { t: 'Time spent on the wrong calls', d: 'Staff spend time on enquiries that were never a fit.' },
    ],
    buildTitle: 'What we set up',
    buildIntro: 'Built on GoHighLevel’s AI tools and connected to your calendar and CRM, so every conversation is logged.',
    builds: [
      { icon: 'phone', t: 'AI voice agent', d: 'Answers or returns calls in a natural voice, using your business details and FAQs.' },
      { icon: 'message', t: 'Conversation AI for SMS and chat', d: 'Replies to texts, web chat and social messages in seconds.' },
      { icon: 'check', t: 'Qualification', d: 'Asks the questions you choose, so your team only spends time on good-fit leads.' },
      { icon: 'calendar', t: 'Booking', d: 'Books straight into your calendar and sends confirmations and reminders.' },
      { icon: 'hand', t: 'Hand-off to your team', d: 'Passes warm leads or tricky questions to a person, with the conversation history attached.' },
      { icon: 'shield', t: 'Testing and tuning', d: 'We test real scenarios and refine the scripts before and after launch.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      { t: 'Map your calls', d: 'We list the questions customers ask and what a good lead looks like for you.' },
      { t: 'Write the scripts', d: 'Answers, qualification questions and hand-off rules in your tone of voice.' },
      { t: 'Connect it', d: 'Calendar, CRM, phone number and notifications wired together.' },
      { t: 'Test it', d: 'We run through realistic calls and messages and fix anything that sounds off.' },
      { t: 'Launch and refine', d: 'We review real conversations and improve the responses over time.' },
    ],
    faqs: [
      { q: 'Will callers know it’s AI?', a: 'We recommend being upfront about it. Most callers care more about getting a quick, useful answer and a booked appointment.' },
      { q: 'What happens if the AI can’t answer?', a: 'It hands the conversation to your team, either by transferring, taking a message or notifying the right person, with the details attached.' },
      { q: 'Does it replace my receptionist?', a: 'Usually not. It covers the times and volumes your team can’t, and takes repetitive questions off their plate.' },
      { q: 'Do I need GoHighLevel?', a: 'It runs best inside GoHighLevel, which we can set up for you as part of the project.' },
    ],
    contactService: 'AI Automation & Voice',
    related: ['missed-call-text-back', 'gohighlevel-crm', 'dental-clinics'],
    ctaTitle: 'Stop missing the calls that matter.',
  },
  {
    slug: 'missed-call-text-back',
    kind: 'service',
    metaTitle: 'Missed-Call Text-Back & Automated Lead Follow-Up',
    metaDescription: 'Missed-call text-back and automated follow-up that replies to every missed call and new enquiry in seconds, by SMS, email and WhatsApp. Set up in GoHighLevel by Horizon Technovations.',
    kicker: 'Missed-call text-back',
    h1: 'Every missed call gets a reply in seconds.',
    lead: 'When you can’t pick up, the caller gets a text straight away, and the conversation carries on until they book. Add automated follow-up across SMS, email and WhatsApp, and leads stop going cold.',
    problemTitle: 'The cost of a missed call',
    problems: [
      { t: 'Callers don’t leave voicemails', d: 'Most people who reach voicemail just try the next business.' },
      { t: 'Call-backs come too late', d: 'By the time someone calls back, the customer has often booked elsewhere.' },
      { t: 'One message, then silence', d: 'Leads that don’t reply to the first message are usually never contacted again.' },
      { t: 'Old leads left untouched', d: 'Past enquiries and customers sit in a list nobody works.' },
    ],
    buildTitle: 'What we set up',
    buildIntro: 'Simple to start, and it grows into a full follow-up system as you need it.',
    builds: [
      { icon: 'phone', t: 'Instant missed-call text', d: 'A friendly text the moment a call is missed, with a link to book or reply.' },
      { icon: 'mail', t: 'Follow-up sequences', d: 'SMS, email and WhatsApp messages that continue until the lead replies or books.' },
      { icon: 'zap', t: 'Reply-based branching', d: 'The next message depends on what the lead said, or didn’t say.' },
      { icon: 'calendar', t: 'Booking links and reminders', d: 'Leads book themselves, and reminders cut no-shows.' },
      { icon: 'refresh', t: 'Reactivation campaigns', d: 'Win back old enquiries and past customers with targeted campaigns.' },
      { icon: 'shield', t: 'Compliance and list hygiene', d: 'Unsubscribes, bounces and complaints removed automatically, with US A2P registration if you text US numbers.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      { t: 'Connect your number', d: 'Use your existing number or a new tracking number.' },
      { t: 'Write the messages', d: 'Short, human messages in your tone, never spammy templates.' },
      { t: 'Build the follow-up', d: 'Timing, channels and branching set to how your customers buy.' },
      { t: 'Test everything', d: 'Every path is tested end to end before going live.' },
      { t: 'Review and improve', d: 'We look at replies and bookings and tune the sequence.' },
    ],
    proof: [
      { id: 'ie-cabinets', why: 'Calls and booked appointments from lead sources, gathered in one GoHighLevel inbox.' },
      { id: 'franchise-rocket', why: 'Multi-step email and LinkedIn sequences that react to whether a lead replies.' },
    ],
    faqs: [
      { q: 'Can I keep my current phone number?', a: 'Usually yes. We can also add a tracking number if you want to see which ads drive calls.' },
      { q: 'Is it legal to text people who called me?', a: 'Replying to someone who contacted you is generally fine, and opt-outs are handled automatically. For US numbers we handle A2P 10DLC registration so messages are delivered.' },
      { q: 'Won’t automated messages feel robotic?', a: 'Not if they’re written well. We keep them short and personal, and hand over to a person as soon as the lead replies.' },
      { q: 'How quickly can this be live?', a: 'A basic missed-call text-back can be live quickly; a full follow-up system usually takes a few weeks, agreed up front.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['ai-receptionist', 'gohighlevel-crm', 'home-services'],
    ctaTitle: 'Turn missed calls into booked jobs.',
  },
  {
    slug: 'n8n-automation',
    kind: 'service',
    metaTitle: 'n8n Automation Services & Custom Workflow Automation',
    metaDescription: 'Custom n8n automation that connects your tools, reads emails, looks up data and replies automatically. See the Broker Filter we built for Franchise Rocket. By Horizon Technovations.',
    kicker: 'n8n automation',
    h1: 'Custom n8n automations for the jobs your team does by hand.',
    lead: 'When off-the-shelf tools can’t do it, n8n can. We build custom workflows that read emails, extract the details, look things up in live data and reply automatically, so repetitive work stops eating your team’s day.',
    problemTitle: 'Signs you need a custom automation',
    problems: [
      { t: 'Copying data between tools', d: 'Someone re-types details from emails or forms into a CRM or spreadsheet.' },
      { t: 'The same lookup, every time', d: 'Checking availability, locations or records manually before replying.' },
      { t: 'Tools that don’t talk to each other', d: 'Your CRM, email, sheets and apps all hold part of the picture.' },
      { t: 'Replies that depend on rules', d: 'The answer follows clear logic, but a person still has to work it out.' },
    ],
    buildTitle: 'What we build with n8n',
    buildIntro: 'Workflows are documented, tested and built so your team can see exactly what they do.',
    builds: [
      { icon: 'mail', t: 'Email parsing', d: 'Read incoming emails and pull out names, locations, requirements and other details.' },
      { icon: 'globe', t: 'Live data lookups', d: 'Check APIs and services such as Google Places to find, match or verify information.' },
      { icon: 'zap', t: 'Decision logic', d: 'If this, then that, with fallbacks for when the first answer isn’t available.' },
      { icon: 'message', t: 'Automatic replies', d: 'Send the right response to the right person, with the right details filled in.' },
      { icon: 'pipeline', t: 'CRM and sheet sync', d: 'Keep GoHighLevel, spreadsheets and other tools up to date without copy-paste.' },
      { icon: 'shield', t: 'Monitoring and error handling', d: 'Failures are flagged, so nothing silently breaks.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      { t: 'Map the process', d: 'We write down exactly what your team does today, step by step.' },
      { t: 'Design the logic', d: 'Rules, data sources and fallbacks agreed before building.' },
      { t: 'Build in n8n', d: 'The workflow is built, connected to your tools and documented.' },
      { t: 'Test with real cases', d: 'We run real examples through it, including the awkward ones.' },
      { t: 'Launch and support', d: 'We watch the first runs closely and adjust as needed.' },
    ],
    proof: [
      { id: 'franchise-rocket', why: 'The Broker Filter: reads broker emails, finds the nearest available territory with Google Places, widens to a 60-mile radius if needed and replies automatically.' },
      { id: 'realise', why: 'The event funnel for the N8N Hackathon Revolution 2025.' },
    ],
    faqs: [
      { q: 'Why n8n instead of Zapier?', a: 'n8n handles more complex logic, branching and data processing, and can be more cost-effective at volume. We’ll recommend whichever fits the job.' },
      { q: 'Who hosts the workflows?', a: 'They can run on n8n Cloud or your own server. Either way, you own them.' },
      { q: 'Can it connect to GoHighLevel?', a: 'Yes. n8n works well alongside GoHighLevel for the jobs GoHighLevel’s own workflows can’t do.' },
      { q: 'What if something breaks?', a: 'We build in error alerts, and ongoing support is available as a monthly plan.' },
    ],
    contactService: 'AI Automation & Voice',
    related: ['gohighlevel-crm', 'franchise-rocket', 'estate-agents'],
    ctaTitle: 'Have a process that should run itself?',
  },

  /* ---------------- INDUSTRIES ---------------- */
  {
    slug: 'home-services',
    kind: 'industry',
    metaTitle: 'CRM, Missed-Call Text-Back & Websites for Home Service Businesses',
    metaDescription: 'Lead follow-up systems for HVAC, plumbing, roofing, electrical, cleaning and contractor businesses: missed-call text-back, AI reception, CRM pipelines and websites. By Horizon Technovations.',
    kicker: 'For home service businesses',
    h1: 'Stop losing jobs to the phone you couldn’t answer.',
    lead: 'HVAC, plumbing, roofing, electrical, cleaning and contracting businesses get their best leads by phone, often while the team is on a job. We build the system that answers, follows up and books, so demand turns into work.',
    problemTitle: 'Where home service businesses lose work',
    problems: [
      { t: 'Calls missed on the job', d: 'Hands are full, the phone rings out, and the customer calls the next company.' },
      { t: 'Quotes that never get chased', d: 'Estimates go out and nobody follows up, so they quietly go to a competitor.' },
      { t: 'Ad leads left waiting', d: 'Paid leads sit for hours, by which time they’ve booked elsewhere.' },
      { t: 'Few reviews', d: 'Happy customers rarely leave a review unless someone asks at the right moment.' },
    ],
    buildTitle: 'The system we’d build for you',
    buildIntro: 'Set up in GoHighLevel and shaped around how your jobs actually run.',
    builds: [
      { icon: 'phone', t: 'Missed-call text-back', d: 'Every missed call gets a text in seconds, with a link to book.' },
      { icon: 'bot', t: 'AI reception', d: 'Answers out-of-hours calls and messages and books jobs into your calendar.' },
      { icon: 'pipeline', t: 'Job pipeline', d: 'From enquiry to quote to booked to paid, so nothing falls through.' },
      { icon: 'refresh', t: 'Quote follow-up', d: 'Automatic reminders after a quote goes out, until the customer decides.' },
      { icon: 'star', t: 'Review requests', d: 'A review request after each finished job, timed to when customers are happiest.' },
      { icon: 'globe', t: 'Website and booking', d: 'A fast, mobile-friendly site with clear calls to action and online booking.' },
    ],
    stepsTitle: 'How we work with home service businesses',
    steps: [
      { t: 'Free call', d: 'We look at how enquiries come in today and where they drop off.' },
      { t: 'Fixed plan', d: 'A written scope and price, agreed before anything is built.' },
      { t: 'Build and test', d: 'Phone, forms, pipeline and follow-up connected and tested end to end.' },
      { t: 'Go live', d: 'A simple walkthrough for you and your team.' },
      { t: 'Ongoing support', d: 'Optional monthly support, ads and SEO as you grow.' },
    ],
    proof: [
      { id: 'ie-cabinets', why: 'A Los Angeles cabinet maker and contractor: website plus GoHighLevel set up as one inbox for every call and booked appointment.' },
      { id: 'realiiz', why: 'A sales funnel aimed at $5M–$10M roofing companies.' },
    ],
    faqs: [
      { q: 'I’m a one-person business. Is this for me?', a: 'Yes. A missed-call text-back and simple follow-up is often most valuable when there’s nobody else to answer the phone.' },
      { q: 'Can it work with my existing job management software?', a: 'Often yes, through GoHighLevel integrations or a custom n8n workflow. We’ll check on the free call.' },
      { q: 'Do you run ads for home service businesses?', a: 'Yes, Meta and Google ads, connected to the follow-up so every lead is answered quickly.' },
      { q: 'Do you work with UK and US businesses?', a: 'Yes, including US A2P 10DLC registration for texting.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['missed-call-text-back', 'ai-receptionist', 'gohighlevel-crm'],
    ctaTitle: 'Answer every call. Win more jobs.',
  },
  {
    slug: 'dental-clinics',
    kind: 'industry',
    metaTitle: 'Patient Booking, Reminders & AI Reception for Dental and Private Clinics',
    metaDescription: 'Online booking, reminders, AI reception and patient follow-up for dental practices, medspas, physiotherapy and private clinics. Fewer missed calls and no-shows. By Horizon Technovations.',
    kicker: 'For dental and private clinics',
    h1: 'Fewer missed calls, fewer no-shows, fuller diaries.',
    lead: 'Dental practices, medspas, physiotherapy and private clinics lose patients to unanswered calls, slow replies and forgotten appointments. We build booking, reminder and follow-up systems that keep the diary full without adding work for reception.',
    problemTitle: 'Where clinics lose patients',
    problems: [
      { t: 'Reception can’t answer everyone', d: 'At peak times calls ring out, and new patients book elsewhere.' },
      { t: 'No-shows and late cancellations', d: 'Empty chairs that a simple reminder could have filled.' },
      { t: 'Enquiries without follow-up', d: 'Treatment enquiries for implants, aligners or aesthetics go cold without a nudge.' },
      { t: 'Lapsed patients', d: 'Patients overdue for check-ups are never contacted.' },
    ],
    buildTitle: 'The system we’d build for your clinic',
    buildIntro: 'Designed to work alongside your practice management software, not replace it. Clinical records stay where they are.',
    builds: [
      { icon: 'calendar', t: 'Online booking', d: 'Patients book or request appointments online, any time.' },
      { icon: 'mail', t: 'Reminders and confirmations', d: 'SMS and email reminders to cut no-shows and late cancellations.' },
      { icon: 'bot', t: 'AI reception', d: 'Answers common questions and captures new-patient enquiries out of hours.' },
      { icon: 'phone', t: 'Missed-call text-back', d: 'Anyone whose call is missed gets a reply straight away.' },
      { icon: 'refresh', t: 'Treatment follow-up', d: 'Gentle follow-up for consultations and high-value treatment enquiries.' },
      { icon: 'star', t: 'Reviews and recalls', d: 'Review requests after visits, and recall campaigns for overdue patients.' },
    ],
    stepsTitle: 'How we work with clinics',
    steps: [
      { t: 'Free call', d: 'We look at how patients contact you and where they drop off.' },
      { t: 'Fixed plan', d: 'A written scope and price, agreed before anything is built.' },
      { t: 'Build and test', d: 'Booking, reminders and follow-up connected and tested end to end.' },
      { t: 'Train your team', d: 'A short, plain-English walkthrough for reception.' },
      { t: 'Ongoing support', d: 'Optional monthly support as your needs change.' },
    ],
    proof: [
      { id: 'ie-cabinets', why: 'Booked appointments and calls from lead sources gathered in one GoHighLevel inbox, the same pattern a clinic needs.' },
      { id: 'revl', why: 'Multi-location lead routing, so each site sees only its own enquiries.' },
    ],
    faqs: [
      { q: 'Does this replace our practice management software?', a: 'No. It works alongside it for enquiries, reminders and follow-up. Clinical records stay in your existing system.' },
      { q: 'What about patient data and privacy?', a: 'We keep clinical information out of marketing tools and set up consent and opt-outs properly. We’ll discuss your compliance requirements on the call.' },
      { q: 'Can it handle several clinics?', a: 'Yes. Leads and bookings can be routed by location, so each clinic sees its own.' },
      { q: 'Do you work with medspas and physio clinics too?', a: 'Yes. The same booking, reminder and follow-up approach works for most appointment-based clinics.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['ai-receptionist', 'missed-call-text-back', 'gohighlevel-crm'],
    ctaTitle: 'Keep your diary full.',
  },
  {
    slug: 'estate-agents',
    kind: 'industry',
    metaTitle: 'CRM, Lead Routing & Follow-Up for Estate Agents and Property Businesses',
    metaDescription: 'CRM pipelines, automatic lead routing and follow-up for estate agents, lettings and property businesses, so every portal and website enquiry is answered fast. By Horizon Technovations.',
    kicker: 'For estate agents and property businesses',
    h1: 'Every property enquiry answered fast, and routed to the right person.',
    lead: 'Estate agents, lettings and property businesses get enquiries from portals, websites, ads and calls. We build the CRM, routing and follow-up that respond quickly and make sure the right person picks it up.',
    problemTitle: 'Where property leads get lost',
    problems: [
      { t: 'Portal leads left waiting', d: 'Buyers and tenants enquire on several agents at once. The first reply often wins.' },
      { t: 'Unclear ownership', d: 'Enquiries land in a shared inbox and nobody is sure who’s handling them.' },
      { t: 'Valuation leads go cold', d: 'Sellers who asked for a valuation don’t hear back until it’s too late.' },
      { t: 'Past contacts ignored', d: 'Previous buyers, landlords and applicants sit in a database nobody works.' },
    ],
    buildTitle: 'The system we’d build for you',
    buildIntro: 'Built in GoHighLevel, with custom n8n automations where the logic gets more complex.',
    builds: [
      { icon: 'zap', t: 'Instant replies', d: 'Every enquiry acknowledged in seconds, with next steps and booking links.' },
      { icon: 'hand', t: 'Automatic lead routing', d: 'Leads assigned by branch, area or property type to the right negotiator.' },
      { icon: 'pipeline', t: 'Pipelines', d: 'Separate pipelines for buyers, sellers, landlords and tenants.' },
      { icon: 'calendar', t: 'Viewing and valuation booking', d: 'Book viewings and valuations online, with reminders.' },
      { icon: 'refresh', t: 'Nurture and reactivation', d: 'Keep in touch with buyers, landlords and past clients automatically.' },
      { icon: 'chart', t: 'Reporting', d: 'See response times, lead sources and conversion by branch.' },
    ],
    stepsTitle: 'How we work with property businesses',
    steps: [
      { t: 'Free call', d: 'We look at where enquiries come from and how they’re handled today.' },
      { t: 'Fixed plan', d: 'A written scope and price, agreed before anything is built.' },
      { t: 'Build and test', d: 'Routing, pipelines and follow-up connected and tested end to end.' },
      { t: 'Train your team', d: 'A short walkthrough for negotiators and managers.' },
      { t: 'Ongoing support', d: 'Optional monthly support as you grow.' },
    ],
    proof: [
      { id: 'franchise-rocket', why: 'The Broker Filter: an n8n automation that reads real estate brokers’ emails and replies with the best available location automatically.' },
      { id: 'revl', why: 'Automatic routing of leads to the right location’s pipeline.' },
    ],
    faqs: [
      { q: 'Can it take leads from property portals?', a: 'Usually yes, by parsing portal notification emails or using available integrations. We’ll confirm for your portals on the call.' },
      { q: 'Can leads be routed by branch or area?', a: 'Yes. Routing can follow postcode, branch, property type or any rule you set.' },
      { q: 'Does it replace our property software?', a: 'Not necessarily. It can sit alongside it to handle enquiries and follow-up.' },
      { q: 'Do you work with letting agents too?', a: 'Yes. Landlord and tenant pipelines can be set up separately from sales.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['gohighlevel-crm', 'n8n-automation', 'missed-call-text-back'],
    ctaTitle: 'Be the first agent to reply.',
  },

  /* ---------------- CASE STUDIES ---------------- */
  {
    slug: 'franchise-rocket',
    kind: 'case',
    metaTitle: 'Franchise Rocket Case Study: Website, GoHighLevel, Outreach & n8n Broker Filter',
    metaDescription: 'How Horizon Technovations built Franchise Rocket’s website and funnel, GoHighLevel, LinkedIn outreach and the Broker Filter, an n8n automation that replies to brokers with the best available territory.',
    kicker: 'Case study',
    h1: 'Franchise Rocket: the full growth stack, including a custom n8n Broker Filter.',
    lead: 'Franchise Rocket builds recruitment engines for franchise brands across the US, Canada, the UK and Australia. We built the website and funnel, the GoHighLevel account behind it, a LinkedIn and email outreach system, and a custom n8n automation that answers real estate brokers without a person in the loop.',
    client: { name: 'Franchise Rocket', url: 'https://franchiserocket.io/', industry: 'Franchise recruitment', role: 'Website and funnel, GoHighLevel, n8n automation and LinkedIn outreach' },
    problemTitle: 'The challenge',
    problems: [
      { t: 'Brokers asking about locations', d: 'Real estate brokers regularly emailed about leads in specific US cities, and each one needed checking against the territory list.' },
      { t: 'Manual lookups', d: 'Finding the nearest available territory, and a fallback if it was taken, was slow, repetitive work.' },
      { t: 'Outreach at scale', d: 'Reaching franchise brands needed multi-step LinkedIn and email sequences that react to replies.' },
      { t: 'One place for every lead', d: 'The website, funnel and outreach all needed to feed one system.' },
    ],
    buildTitle: 'What we built',
    buildIntro: 'Four connected pieces, each live and working together.',
    builds: [
      { icon: 'globe', t: 'Website and funnel', d: 'The Franchise Rocket website and recruitment funnel at franchiserocket.io.' },
      { icon: 'pipeline', t: 'GoHighLevel', d: 'The CRM and automation layer behind the funnel.' },
      { icon: 'message', t: 'LinkedIn and email outreach', d: 'La Growth Machine campaigns with five branching paths that react to whether a lead accepts, replies or goes quiet, including LinkedIn voice notes.' },
      { icon: 'zap', t: 'The Broker Filter (n8n)', d: 'A custom automation that reads broker emails and replies with the best available territory.' },
    ],
    stepsTitle: 'How the Broker Filter works',
    steps: [
      { t: 'Read', d: 'A broker’s email arrives. n8n pulls out the lead’s city and state.' },
      { t: 'Match', d: 'Live Google Places lookups find the closest city on the franchise’s territory list.' },
      { t: 'Check', d: 'If that territory is open, the broker is told it’s available.' },
      { t: 'Widen', d: 'If not, it searches the list again within a 60-mile radius of the lead.' },
      { t: 'Reply', d: 'n8n emails back the best available location automatically.' },
    ],
    results: [
      'Broker location enquiries answered automatically, with no manual lookups',
      'A fallback search within a 60-mile radius when the first-choice territory is taken',
      'Outreach that adapts to each lead’s response across LinkedIn and email',
      'Website, funnel and outreach feeding one GoHighLevel system',
    ],
    proof: [{ id: 'franchise-rocket', why: 'Live site, the n8n workflow and the outreach campaigns.' }],
    faqs: [
      { q: 'Could you build something similar for my business?', a: 'Yes. Any process that follows clear rules, like checking availability, matching locations or routing enquiries, is a good fit for an n8n automation.' },
      { q: 'Does it need GoHighLevel?', a: 'No. n8n works on its own or alongside GoHighLevel.' },
    ],
    contactService: 'AI Automation & Voice',
    related: ['n8n-automation', 'gohighlevel-crm', 'revl-training'],
    ctaTitle: 'Want a system like this?',
  },
  {
    slug: 'revl-training',
    kind: 'case',
    metaTitle: 'REVL Training Case Study: Funnel, Website & GoHighLevel Lead Routing',
    metaDescription: 'How Horizon Technovations built REVL Training’s TeamGames Global funnel and website, and GoHighLevel workflows that route every Meta lead to the right studio’s pipeline.',
    kicker: 'Case study',
    h1: 'REVL Training: every lead routed to the right studio, automatically.',
    lead: 'REVL Training is a multi-location training brand. For its global team-games event we built the website and funnel, then the GoHighLevel automations that route every Meta lead to the nearest studio, log it and notify the team.',
    client: { name: 'REVL Training: TeamGames Global', url: 'https://revltraining.com/teamgames-global/', industry: 'Fitness franchise', role: 'Funnel, website, automations and pipelines' },
    problemTitle: 'The challenge',
    problems: [
      { t: 'Many studios, one campaign', d: 'Leads from regional Meta campaigns needed to reach the right studio, not a shared inbox.' },
      { t: 'Every lead needed four things', d: 'A tag, an opportunity in the right pipeline, a spreadsheet record and a team notification.' },
      { t: 'Separate regions', d: 'New South Wales and Queensland studios needed their own routing.' },
    ],
    buildTitle: 'What we built',
    buildIntro: 'A funnel for the event and GoHighLevel workflows for each region.',
    builds: [
      { icon: 'globe', t: 'Website and funnel', d: 'The TeamGames Global event pages at revltraining.com.' },
      { icon: 'zap', t: 'Regional Meta lead workflows', d: 'One workflow per region, triggered by Facebook lead form submissions.' },
      { icon: 'hand', t: 'Studio routing', d: 'Each lead branches by the studio they chose and lands in that studio’s pipeline stage.' },
      { icon: 'pipeline', t: 'Pipelines', d: 'One stage per studio, so every location sees only its own leads.' },
    ],
    stepsTitle: 'What happens to each lead',
    steps: [
      { t: 'Capture', d: 'A Facebook lead form is submitted.' },
      { t: 'Tag', d: 'The contact is tagged for the campaign.' },
      { t: 'Route', d: 'The workflow branches by nearest studio.' },
      { t: 'Record', d: 'An opportunity is created, a sheet row is added and the contact is updated.' },
      { t: 'Notify', d: 'The studio team gets an internal notification.' },
    ],
    results: [
      'Leads from each region routed automatically to the right studio',
      'Every lead tagged, logged in a sheet and turned into an opportunity',
      'Studio teams notified as soon as a lead comes in',
    ],
    proof: [{ id: 'revl', why: 'Live site and the GoHighLevel workflows and pipelines.' }],
    faqs: [
      { q: 'Can this work for my multi-location business?', a: 'Yes. Routing by location, branch or service is one of the most common setups we build.' },
      { q: 'Does it work with Google Ads and website forms too?', a: 'Yes. Any lead source that reaches GoHighLevel can be routed the same way.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['gohighlevel-crm', 'dental-clinics', 'franchise-rocket'],
    ctaTitle: 'Got leads for more than one location?',
  },
  {
    slug: 'i-e-cabinets',
    kind: 'case',
    metaTitle: 'I&E Cabinets Case Study: Website & GoHighLevel Unified Inbox',
    metaDescription: 'How Horizon Technovations worked on I&E Cabinets’ website and set up GoHighLevel so every call and booked appointment from their lead sources lands in one inbox.',
    kicker: 'Case study',
    h1: 'I&E Cabinets: every call and booking in one inbox.',
    lead: 'I&E Cabinets is a Southern California cabinet manufacturer and contractor, established in 1981. We worked on the website and set up GoHighLevel so calls and booked appointments from their lead sources all land in one place.',
    client: { name: 'I&E Cabinets', url: 'https://iecabinets.com/', industry: 'Cabinet maker and contractor, Los Angeles', role: 'Website and GoHighLevel' },
    problemTitle: 'The challenge',
    problems: [
      { t: 'Leads from several sources', d: 'Calls and appointments came in from a lead provider, the website and direct calls.' },
      { t: 'Easy to miss one', d: 'With enquiries spread out, it was hard to see everything that needed a response.' },
    ],
    buildTitle: 'What we built',
    buildIntro: 'A website and a single place to manage every enquiry.',
    builds: [
      { icon: 'globe', t: 'Website', d: 'Work on the I&E Cabinets website at iecabinets.com.' },
      { icon: 'message', t: 'Unified GoHighLevel inbox', d: 'Calls and booked appointments from their lead sources gathered in one conversations view.' },
    ],
    stepsTitle: 'How it works day to day',
    steps: [
      { t: 'Enquiry arrives', d: 'A call or booked appointment comes in from any source.' },
      { t: 'Lands in one inbox', d: 'It appears in GoHighLevel conversations alongside everything else.' },
      { t: 'Team responds', d: 'Nothing is spread across separate apps or email threads.' },
    ],
    results: [
      'Calls and booked appointments from lead sources in a single inbox',
      'One place for the team to see and respond to every enquiry',
    ],
    proof: [{ id: 'ie-cabinets', why: 'Live site and the GoHighLevel inbox.' }],
    faqs: [
      { q: 'Can you do this for a trade or contractor business?', a: 'Yes. A unified inbox with missed-call text-back is one of the most useful setups for trades.' },
    ],
    contactService: 'GoHighLevel Systems',
    related: ['home-services', 'missed-call-text-back', 'gohighlevel-crm'],
    ctaTitle: 'Want every enquiry in one place?',
  },
];

export const landingHref = (l: Landing) => (l.kind === 'service' ? `/services/${l.slug}` : l.kind === 'industry' ? `/industries/${l.slug}` : `/work/${l.slug}`);
export const bySlug = (slug: string) => landings.find((l) => l.slug === slug);
export const ofKind = (k: Landing['kind']) => landings.filter((l) => l.kind === k);
/** Case study page for a portfolio project id, if one exists. */
export const caseForProject: Record<string, string> = { 'franchise-rocket': 'franchise-rocket', revl: 'revl-training', 'ie-cabinets': 'i-e-cabinets' };
