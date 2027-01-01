/**
 * Copy for /spots. Facts mirror the app's Spots feature
 * (eventpalour_app/apps/web/lib/spots: categories.ts SPOT_FEATURES and
 * rules.ts). Keep it in step when the app changes.
 */

/**
 * The six spot types, as the app names them (SPOT_CATEGORIES). Photos are
 * from Pexels (free licence, no attribution required); `photoSource` keeps
 * where each came from.
 */
export const SPOT_TYPES = [
  {
    id: "chill",
    label: "Chill spots",
    examples: "Lounges, rooftops, bars and hangout places",
    photo: "/images/spots/chill.webp",
    photoSource: "https://www.pexels.com/photo/35005900/",
  },
  {
    id: "food",
    label: "Food spots",
    examples: "Restaurants, grills, burger and pizza places",
    photo: "/images/spots/food.webp",
    photoSource: "https://www.pexels.com/photo/36968587/",
  },
  {
    id: "cafe",
    label: "Cafés",
    examples: "Coffee, tea and brunch",
    photo: "/images/spots/cafe.webp",
    photoSource: "https://www.pexels.com/photo/7709077/",
  },
  {
    id: "activity",
    label: "Activities",
    examples: "Go-karting, paintball, gaming, paint & sip",
    photo: "/images/spots/activity.webp",
    photoSource: "https://www.pexels.com/photo/7586521/",
  },
  {
    id: "sports",
    label: "Sports & courts",
    examples: "Padel, football, golf range, swimming",
    photo: "/images/spots/sports.webp",
    photoSource: "https://www.pexels.com/photo/39073339/",
  },
  {
    id: "venue",
    label: "Venues for hire",
    examples: "Spaces for parties, events and private hire",
    photo: "/images/spots/venue.webp",
    photoSource: "https://www.pexels.com/photo/5191742/",
  },
] as const

export const SPOT_OWNER_STEPS = [
  {
    title: "Open your workspace",
    body: "Sign up for free as an Organizer and open your workspace. Invite your team if you need help managing your place.",
  },
  {
    title: "Build your page",
    body: "In the sidebar, open Experiences → Manage. Create your Spot in the Page tab, pick your type and add photos, opening hours, menus, prices or courts, and deals.",
  },
  {
    title: "Take bookings",
    body: "Turn on tables, paid slots or requests. Guests pay by M-PESA, and you confirm or decline requests.",
  },
] as const

export const SPOT_OWNER_POINTS = [
  "Listing is free",
  "Standard 5% per paid booking, invoiced monthly",
  "Same workspace as your events",
  "Confirm or decline requests",
  "Table deposits and party size",
  "Add-ons on courts and sessions",
] as const

export const SPOT_FAQ = [
  {
    q: "What is Event Parlour Spots?",
    a: "Spots is a directory of places to go in Nairobi: chill spots, food spots, cafés, activities, sports courts and venues for hire. Each place has a page with its menu or prices, deals, opening hours and photos, and you can book a table, a court or a space and pay by M-PESA.",
  },
  {
    q: "How do I book a table or a court?",
    a: "Open the spot's page and use the booking box. Tables take a date, time and party size, with a deposit if the place asks for one. Courts and sessions are paid upfront by M-PESA. Groups and private hire send a request that the place confirms.",
  },
  {
    q: "How far ahead can I book?",
    a: "Up to 60 days ahead, and at least 30 minutes before the time you want. An unpaid court or session is held for 15 minutes.",
  },
  {
    q: "How much does it cost to list a spot?",
    a: "Listings are free. Event Parlour charges a 5% platform fee on paid reservations and bookings, invoiced monthly. Booking money goes directly to your registered Paybill, Till or bank. Complete KYC and register your payout destination before accepting paid bookings.",
  },
  {
    q: "How do I list my place?",
    a: "Sign up as an Organizer, open your workspace, then go to Experiences → Manage. Create your Spot in the Page tab, choose your type, add your details and publish. Listing is free.",
  },
] as const
