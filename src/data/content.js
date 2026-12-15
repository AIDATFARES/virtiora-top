/** Marketing content blocks. Every claim in this file must stay accurate for Virtiora IPTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'Weekend league fixtures, midweek cup ties and international breaks, with the kick-off time listed in the guide ahead of the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Network feeds and one-game-per-channel packages, so a single fixture is quick to find on a night when ten are on.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and MMA events have their own groups, listed near the top when they are on air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films for every mood', text: 'Recent releases and older favourites sorted by genre inside the 200,000+ title VOD library, each with artwork and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, one season at a time', text: 'Choose a show and a season, then play from the first episode or pick up where you left off yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf kept for 4K', text: 'Ultra HD channels and titles sit in their own group, with Full HD versions nearby for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News, day and night', text: 'National and international bulletins plus rolling coverage, from the early programme to the late edition.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'The main networks and their city stations, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Nature, travel, food, reality and music channels for the evenings when no match is scheduled.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programmes are grouped separately, and many player apps can hide groups you do not want on screen.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family favourites in the on-demand library, ready for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when a household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/), or ask for a [free trial](/free-trial/) to test the service first.', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written. After payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) is sent in that same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install the app and press play', text: 'Open the [guide for your device](/installation/), type in the login and the channel list loads. If a step fails, the support team is online.', href: '/installation/', cta: 'Read the setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/player and /nl): upscaled to 1920px
 * wide, served without re-compression. Captions describe only what is
 * visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'vr-ny-local-news': [1920, 1027], 'vr-cbs-network': [1920, 1025], 'vr-nbc-local': [1920, 1025],
  'vr-mlb-package': [1920, 1018], 'vr-news-network': [1920, 1021], 'vr-spiderman-vod': [1920, 1017],
  'vr-outcome-vod': [1920, 1016], 'vr-bioscoop-posters': [1920, 1023], 'vr-dutch-uhd': [1920, 1019],
  'vr-hbo-max': [1920, 1015],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 1020];

export const screens = [
  { id: 'mlb', cat: 'sport', tag: 'Baseball', image: S('vr-mlb-package'), title: 'A baseball package, game by game', text: 'An MLB group where every game has its own channel, with a pitcher on the mound in the preview window.' },
  { id: 'ny-local', cat: 'live', tag: 'Local TV', image: S('vr-ny-local-news'), title: 'New York stations in one list', text: 'Regional network channels listed by city, with a live local broadcast playing in the window.' },
  { id: 'spiderman', cat: 'vod', tag: 'Movies', image: S('vr-spiderman-vod'), title: 'A film playing from the on-demand shelf', text: 'A movie opened from a 4K movies category, with a progress bar and the category list beside it.' },
  { id: 'cbs', cat: 'live', tag: 'Networks', image: S('vr-cbs-network'), title: 'A network and its regional feeds', text: 'A long list of regional channels from one broadcaster, the live picture on the right.' },
  { id: 'hbo', cat: 'live', tag: 'Premium', image: S('vr-hbo-max'), title: 'A premium channel group', text: 'A streaming-network package where each line shows its current title in the guide.' },
  { id: 'outcome', cat: 'vod', tag: 'New film', image: S('vr-outcome-vod'), title: 'A recent release, ready to play', text: 'A new title from the Apple category with the player controls and an episode runtime visible.' },
  { id: 'nbc', cat: 'live', tag: 'News', image: S('vr-nbc-local'), title: 'Local news channels, city by city', text: 'A set of regional news stations, each with its own bulletin time, and a live outdoor feed.' },
  { id: 'dutch', cat: 'live', tag: 'UHD', image: S('vr-dutch-uhd'), title: 'A Dutch Ultra HD group', text: 'A Netherlands-focused category with UHD-labelled channels and a current programme per line.' },
  { id: 'posters', cat: 'vod', tag: 'Movies', image: S('vr-bioscoop-posters'), title: 'A poster wall of new films', text: 'A cinema category shown as artwork tiles, sorted by the date each title was added.' },
  { id: 'news', cat: 'live', tag: 'News', image: S('vr-news-network'), title: 'A news network line-up', text: 'Public-affairs and news channels in one group, with the schedule bar under the video.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series on demand' },
  { icon: 'spark', value: '4K & FHD', label: 'streams' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'built-in TV guide' },
  { icon: 'screens', value: '1 to 3', label: 'screens' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'served regions' },
];

export const features = [
  { icon: 'spark', title: 'Sharp pictures, up to 4K', text: 'Plenty of channels and titles play in 4K Ultra HD, the rest in Full HD. What you actually see also depends on your device and [your home connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that works', text: 'In supported apps the [EPG](/support/getting-started/#epg-guide) shows tonight’s schedule, so you read the evening instead of scrolling through channels.' },
  { icon: 'devices', title: 'No new hardware needed', text: 'Install a player app on [a screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login options', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) explains which one suits which app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) is simple to browse.' },
  { icon: 'screens', title: 'Up to three screens at once', text: 'Install the app on any number of devices. The [screens on your plan](/pricing/) set how many can stream at the same moment.' },
  { icon: 'chat', title: 'A person on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and replies with a fix, not a template.' },
  { icon: 'gift', title: 'A free trial to start', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and your own internet line before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test it first', text: 'A [free trial](/free-trial/) lets you try Virtiora IPTV on your own screen before you spend anything.' },
  { icon: 'plans', title: 'Prices you can read', text: '[Each plan](/pricing/) states its length, its screens and what it costs per month. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
