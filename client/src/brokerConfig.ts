/**
 * BROKER CONFIGURATION FILE
 * ===========================
 * To set up a new broker site, simply update the values below.
 * All pages pull their broker-specific information from this single file.
 */

export const brokerConfig = {
  // Company Info
  companyName: "ProPlus Business Alliance",
  companySubtitle: "a Business Broker Development Group, LLC Company",
  parentCompany: "Business Broker Development Group, LLC",

  // Broker Info
  brokerName: "Toby Barker",
  brokerTitle: "Principal Broker/Owner",
  brokerPhone: "972-643-8075",
  brokerPhoneDisplay: "972.643.8075",
  brokerEmail: "info@dallasbizbuysell.com",
  brokerEmail2: "", // Keep personal email addresses off the public website

  // Location
  location: "Dallas Fort Worth and Surrounding Areas, with Brokers Nationwide",
  locationShort: "Dallas / Fort Worth, TX",

  tagline: "Represented. Not just listed.",

  // Hero image path (upload your city skyline here)
  heroImage: "/assets/dallas-blue-hour.webp",

  // Broker headshot (optional - leave empty string to hide)
  brokerPhoto: "/assets/toby-barker.webp",

  // Testimonial (optional)
  testimonial: {
    quote:
      "The service we received from ProPlus Business Alliance definitely exceeded any expectations. I would highly recommend the ProPlus team to any business owner who is entertaining their options or just curious about the value of their business. Our business sold in five months and for pretty close to the estimated value from our initial visit.",
    author: "Joey G., Former Owner",
  },

  // "Become a Broker" link - links to your main site
  becomeBrokerUrl: "http://www.bizbrokersuccess.com",

  // Copyright year
  copyrightYear: "2026",

  // Stats shown in the teal bar on homepage
  stats: [
    "FREE BUSINESS VALUATION",
    "NO UPFRONT FEES · 100% PERFORMANCE BASED",
    "NETWORK OF OVER 6,000 BUYERS",
  ],
};


export const teamIntro = "We are a dedicated team of business brokerage professionals committed to helping Dallas-area business owners achieve a successful transition. With 30+ years of combined industry experience and access to a network of 6,000+ buyers, we combine local expertise, personal attention, and a strategic, results-focused approach to provide representation and guidance at every step of the sale.";

export const brokers = [
  {
    name: brokerConfig.brokerName,
    title: brokerConfig.brokerTitle,
    shortTitle: "Broker/Owner",
    phone: brokerConfig.brokerPhone,
    displayPhone: brokerConfig.brokerPhoneDisplay,
    email: brokerConfig.brokerEmail,
    photo: brokerConfig.brokerPhoto,
    linkedIn: "https://www.linkedin.com/in/toby-barker-012198",
    summary: "Brokerage leadership, transaction strategy, and industry experience.",
    bio: "Toby Barker is the Principal Broker and Owner of ProPlus Business Alliance, helping business owners successfully sell, transition, and maximize the value of what they’ve built. Drawing on 30+ years of combined industry experience, he leads a results-focused approach to confidential business sales, valuations, and qualified buyer outreach. He has also trained, developed, and coached more than 75 business brokers nationwide through Business Broker Development Group.",
  },
  {
    name: "Lori Lovelace",
    title: "Dallas Area Broker",
    shortTitle: "Dallas Broker",
    phone: "214-707-0273",
    displayPhone: "214.707.0273",
    email: "lori@dallasbizbuysell.com",
    photo: "/assets/lori-lovelace.webp",
    summary: "Local representation and support for Dallas-area business owners and buyers.",
    bio: "Lori Lovelace is the Dallas Area Broker for the ProPlus team. Passionate about helping owners navigate a successful sale, she brings local market knowledge, thoughtful guidance, and a client-first approach to every engagement. Lori serves business owners and buyers with personal attention, local representation, and support throughout the brokerage process.",
  },
];
