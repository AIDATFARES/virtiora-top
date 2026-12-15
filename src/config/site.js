/**
 * Virtiora IPTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Virtiora IPTV.
 */

export const site = {
  name: 'Virtiora IPTV',
  shortName: 'Virtiora',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Virtiora', 'Virtiora TV', 'VirtioraTV', 'Virtiora IPTV subscription', 'virtiora.top'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-15',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.virtiora.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV for live sport, films and series in up to 4K, on the screens you already own.',
  description:
    'Virtiora IPTV is a subscription service for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/virtiora-share.png',
  themeColor: '#15122e',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Virtiora IPTV, could you send me details about your IPTV plans?',
  header: 'Hello Virtiora IPTV, I have a question before ordering.',
  support: 'Hello Virtiora IPTV, I need help getting set up.',
  help: (topic) => `Hello Virtiora IPTV, I checked "${topic}" in your help centre and still need assistance.`,
  installation: (device) => `Hello Virtiora IPTV, please help me set up the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi Virtiora IPTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Virtiora IPTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What are the next steps?`,
  channels: 'Hello Virtiora IPTV, could you check whether some channels I follow are in your line-up?',
  category: (name) => `Hello Virtiora IPTV, I would like more information about your ${name} section.`,
  freeTrial: 'Hello Virtiora IPTV, I would like to try the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Virtiora IPTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello Virtiora IPTV, I would like information about becoming a reseller.',
  resellerDemo: 'Hello Virtiora IPTV, can I get a walkthrough of the reseller panel before I buy credits?',
  footer: 'Hello Virtiora IPTV, I have a question for your team.',
};
