export const faqCategories = [
  {
    id: 'basics',
    title: 'About Virtiora IPTV',
    items: [
      { q: 'What does Virtiora IPTV actually sell?', a: 'Virtiora IPTV is a subscription for watching television over the internet. There is no cable box and no dish: the channels stream into a player app on your Smart TV, stick, phone or computer. One login opens 50,000+ live channels and 200,000+ VOD movies and series, and every device has its own [setup guide](/installation/).' },
      { q: 'Should I write Virtiora IPTV, Virtiora TV or just Virtiora?', a: 'Any of them finds us. The brand is Virtiora IPTV, and people also type Virtiora, Virtiora TV or VirtioraTV into a search box. All of those spellings lead to this website.' },
      { q: 'What is in every plan?', a: 'The whole service, every time: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG TV guide. Plans differ only by length and by how many screens can stream together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'None of them. You need an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and connection first.' },
      { q: 'Where is the service meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, while the channel list is gathered from around the world. Living somewhere else? [Ask the team](/contact/) and you will get a plain answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Three lengths are on offer: 3, 6 and 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists the full price of every plan and its cost per month.' },
      { q: 'What is a screen?', a: 'A screen is any device that is streaming right now. You can install the app on as many devices as you want; the plan decides how many may play at the same time.' },
      { q: 'Is two screens cheaper than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Contact us](/contact/) with your current plan and the team explains how to add a screen or extend the period.' },
      { q: 'Does the subscription renew on its own?', a: 'No. This website stores no card details, so nothing is charged automatically. You choose when to renew, in WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch on?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows and Mac. The [devices page](/devices/) has the list.' },
      { q: 'Which app should I install?', a: 'That depends on your device. When you order, the team names a player that runs well on your model at the moment. The [login types article](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay within your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and sign-in',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is the installation hard?', a: 'No. Install a player, enter the login and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and next. The [EPG help article](/support/getting-started/#epg-guide) explains how.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How is payment handled?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms the payment options and switches your line on inside WhatsApp. The website never takes a payment itself.' },
      { q: 'What if I cannot get it working?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Roughly 10 Mbps per Full HD stream and 25 Mbps or more per 4K stream. A network cable beats Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through the checks one at a time.' },
      { q: 'A single channel will not play. Now what?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'At every hour. People reply to WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial truly free?', a: 'Yes. No card details are requested and nothing is charged. Your test access arrives on WhatsApp.' },
  { q: 'What should I check during it?', a: 'Open live channels, look at the TV guide and judge the picture on your own device and line. List the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is billed. If you liked it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does a credit buy?', a: 'One credit covers one month on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my prices?', a: 'You do. Charge what your market will pay, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I receive the panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see it before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first contact. Virtiora IPTV supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [setup guides](/installation/).' },
];
