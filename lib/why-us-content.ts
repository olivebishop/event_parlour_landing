/**
 * Shared copy for /why-us — static HTML, JSON-LD, and the testimonial marquee.
 * Keep quotes tied to real public posts; product claims match the app.
 */

export type WhyUsTestimonial = {
  name: string
  /** Role, e.g. "Founder". With `company`, shown as "Founder, **Company**". */
  profession: string
  company?: string
  link: string
  description: string
  /** Photo in public/people-say/. Leave out to show the person's initials. */
  avatar?: string
}

export const WHY_US_REASONS = [
  {
    title: "Built for Kenya",
    body: "Sell tickets with M-PESA checkout in Kenyan Shillings, run the door with QR check-in, and manage the night from one workspace. Event Parlour is made for organizers in Nairobi, Mombasa, Kisumu, and across Kenya, with the rest of East Africa coming soon.",
  },
  {
    title: "Distribution before another dashboard",
    body: "List once and land in a marketplace where people are already looking for their next event. Share a storefront, push updates, and keep attendees close instead of hoping a link in a bio sells the room.",
  },
  {
    title: "Clear fees, free when the night is free",
    body: "Free, registration-only events have no Event Parlour platform fee. Paid tickets have a standard 5% platform fee invoiced after the event. Ticket money settles directly at checkout; payment-network charges are separate.",
  },
  {
    title: "One place for the team and the door",
    body: "Invite teammates, sell tickets, transfer passes when plans change, and check guests in from the web or the desktop app on Mac and Windows — without juggling three tools on show night.",
  },
] as const

export const WHY_US_TESTIMONIALS: WhyUsTestimonial[] = [
  {
    name: "Brian Martin",
    profession: "Back End Engineer",
    link: "https://x.com/Br1anMartin/status/2016462343069106487?s=20",
    description: "Clean UI, BETTER UX",
    avatar: "/people-say/brian.jpg",
  },
  {
    name: "Dennis",
    profession: "X user",
    link: "https://x.com/_realDennis_/status/2077330550172287327?s=20",
    description:
      "Hebu mjaribu @event_parlour eventparlour.com these new products may suprise you, try them",
    avatar: "/people-say/denis.jpg",
  },
  {
    name: "Stanley Masinde",
    profession: "Founder",
    company: "Usesendy",
    link: "https://x.com/StanleyMasinde_/status/2013182135658574117?s=20",
    description:
      "Congratulations on your milestone. Guys, if you're looking for a home for your events, check out Event Parlour.",
    avatar: "/people-say/masinde.jpg",
  },
  {
    name: "Ndegwa",
    profession: "Software Engineer",
    link: "https://x.com/ndegwa_official/status/2013313456405909784?s=20",
    description: "This UI looks so good!",
    avatar: "/people-say/ndegwa.jpg",
  },
  {
    name: "Tech Fabrizoo",
    profession: "Tech creator",
    link: "https://x.com/TechFabrizoo/status/2013315566560260380?s=20",
    description: "Amazing work.",
    avatar: "/people-say/tech-fabrizoo.jpg",
  },
  {
    name: "Eric Muturi",
    profession: "Founder",
    company: "Jepaks",
    link: "https://x.com/MuturiEric_W/status/2015088832350151149?s=20",
    description:
      "I do not own it, but I like the project so far. A solid one 💯💯 and more to come. Platform for events, organizers, speakers, and attendees.",
    avatar: "/people-say/erick.jpg",
  },
  {
    name: "David Amunga",
    profession: "Software Engineer",
    link: "https://x.com/davidamunga_/status/1903552861746712822?s=20",
    description: "Looks good!!!",
    avatar: "/people-say/amuga.jpg",
  },
  {
    name: "Sospeter Mongare",
    profession: "Founder",
    company: "Flaresend",
    link: "https://x.com/msnmongare/status/1903542538654646529?s=20",
    description:
      'Clear value proposition: "Event platform for everyone". Nice showcase of events and their details. Clear call-to-action buttons like "Create Your Event".',
    avatar: "/people-say/mongare.jpg",
  },
]

/**
 * More people who posted good words about Event Parlour on X. They appear only
 * as faces on the home page wall, so /why-us keeps its curated quotes.
 */
export const COMMUNITY_SHOUTOUTS: { name: string; link: string; avatar: string }[] = [
  { name: "Blackie", link: "https://x.com/blackie_360/status/2087631576536592702", avatar: "/people-say/blackie.jpg" },
  { name: "Mogire Laban", link: "https://x.com/laban_mogire/status/2077379356322628071", avatar: "/people-say/mogire.jpg" },
  { name: "Njuguna Mureithi", link: "https://x.com/mureithi_me/status/2023859463804121256", avatar: "/people-say/mureithi.jpg" },
  { name: "Jensen Njwang'a", link: "https://x.com/KROEHSv/status/2128478170504392875", avatar: "/people-say/jensen.jpg" },
  { name: "Mike", link: "https://x.com/deshumacker/status/2061431813080269190", avatar: "/people-say/mike.jpg" },
  { name: "Ian Dancan", link: "https://x.com/your_javaguy/status/2128023981957562506", avatar: "/people-say/ian.jpg" },
  { name: "غوكس", link: "https://x.com/gikunjuu/status/2098259037452144838", avatar: "/people-say/gikunju.jpg" },
  { name: "Wayne Gakuo", link: "https://x.com/wayne_gakuo/status/2108465631070663127", avatar: "/people-say/wayne.jpg" },
  { name: "Willy Mwangi", link: "https://x.com/willythedev/status/2108370727128764903", avatar: "/people-say/willy.jpg" },
  { name: "Dev Enock", link: "https://x.com/dev_enock/status/2108384444037865784", avatar: "/people-say/enock.jpg" },
  { name: "Tech Group Kenya", link: "https://x.com/TechGroupKenya/status/2111043970499232023", avatar: "/people-say/tech-group-kenya.jpg" },
  { name: "Gurbinder", link: "https://x.com/legionsdev/status/2085145342690066893", avatar: "/people-say/gurbinder.jpg" },
]
