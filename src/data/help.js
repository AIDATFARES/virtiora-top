/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Virtiora IPTV Help: Ordering, Logins & the TV Guide',
    metaDescription: 'Virtiora IPTV getting-started help for the best IPTV subscription: how to order, which Xtream, M3U or MAG login you get and how the EPG shows 50,000+ channels.',
    intro: 'Your first day, from picking a plan to watching the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only have to hit send.',
          'Someone from the team answers in the chat, confirms the price and how to pay, then activates your line. The website never takes money itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U link or MAG portal',
        body: [
          'Your login comes in one of three forms. **Xtream Codes** is a server address with a username and a password. An **M3U link** is a playlist URL that most players accept. A **MAG portal** is a web address entered into a MAG box.',
          'Xtream Codes is normally the smoothest, since the app fetches channel groups, the TV guide and the VOD library together. The M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that shows what is on now and what follows, channel by channel. Virtiora IPTV includes it, and it appears in every app able to read guide data.',
          'Right after the first sign-in the grid can take a few minutes to fill. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'The service plays inside third-party player apps. The best one depends on your device, so the team recommends one that behaves well on your model right now.',
          'Install it, then open the [guide for your device](/installation/). The player can sit on many devices; your plan limits how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a stray space at the end causes an error. The first sync downloads the channel list and the guide, which may take a minute or two.',
          'Afterwards, mark the channels you watch most as favourites so they stay at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with your answers filled in.',
          'The team replies with a trial login. It costs nothing, and you choose a plan only if you are happy. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Virtiora IPTV Fixes: Buffering, Login & Guide Problems',
    metaDescription: 'Virtiora IPTV troubleshooting for a #1 IPTV service experience: fix buffering, a refused login, a blank guide, one dead channel or a crashing app, 24/7 help.',
    intro: 'Quick remedies for the issues we hear about most. If they do not work, the team is on WhatsApp at every hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then test a network cable in place of Wi-Fi. Pause large downloads, console updates and other streams in the house.',
          'Also make sure you are within your plan’s screen count: a phone or a second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details again by hand. Look for capital letters, the digit 0 versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is blank',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, choose “Refresh EPG” or “Update guide” and run it once.',
          'A few apps load the guide only with Xtream Codes. If you use an M3U link, ask us whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the issue is that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Virtiora IPTV Billing: Renewals, Screens & Refund Window',
    metaDescription: 'Virtiora IPTV billing help for the best IPTV subscription value: renewing, adding a screen and the 5-day refund window. Plans from $35, no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and protecting your login.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews by itself, because this website holds no card details. Write to the team before your plan runs out and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'When a technical fault blocks playback and support cannot fix it within 5 days of purchase, you may request a refund. The conditions are written in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login to yourself',
        body: [
          'The login belongs to your own household. Never post it online or pass it on: shared lines can be suspended, and extra viewers eat into your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
