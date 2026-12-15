import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the Virtiora IPTV team tells each customer which
 * login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your Virtiora IPTV login',
  body: 'Use the [login type](/support/getting-started/#login-types) you were sent: Xtream Codes (server address, username, password) or an M3U link. Enter each value slowly. Logins are case-sensitive, and one extra space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then set favourites',
  body: 'Your first sign-in pulls down the channel list and the TV guide, which can take a minute or two. Once it is done, open a group, start a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'A live Virtiora IPTV plan or free trial, and the login the team sent over WhatsApp',
  'A stable internet line (on a TV, a network cable is better than Wi-Fi)',
  'Some free storage for a single player app',
];

const sharedFixes = [
  {
    q: 'My login is rejected',
    a: 'Type the details by hand instead of pasting them. Watch for capital letters and a zero mistaken for the letter O, and check that the server address begins with “http://” and ends with its port. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stall or pause',
    a: 'Restart the device and the router, use a cable if possible and stop heavy downloads on the same network. Confirm you are inside the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) covers each step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick gives almost any TV with an HDMI port a Virtiora IPTV screen. You download one player from the Amazon Appstore, type in your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV that is signed in to an Amazon account'],
    steps: [
      { title: 'Start Find, then Search', body: 'On the Fire TV home screen, highlight Find and pick Search. Alternatively, hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait until the button turns into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A nearly full stick is the usual culprit, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield download players directly from Google Play. Once you sign in, Virtiora IPTV behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device that is signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Go to Settings → Apps, pick the player and clear its cache and data. Restart from Settings → System → Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer a store with plenty of IPTV players. Some apps take your Virtiora IPTV login on the TV itself, others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Enter Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the magnifier to find the player our team named.' },
      { title: 'Install, then open', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or log in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Virtiora IPTV M3U link or Xtream details. Other apps accept the login on the TV. You can also send the code to the [support team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player there and Virtiora IPTV plays on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) that is connected to the internet'],
    steps: [
      { title: 'Go to the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your Virtiora IPTV playlist. Otherwise, enter the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wire is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Virtiora IPTV plays through an App Store player driven by the Siri Remote, a neat living-room arrangement. Guides for the other devices sit in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Look for the player we recommended, press Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings → System → Restart. If that fails, delete and reinstall the app, and [let us know](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Virtiora IPTV from a portal that recognises the box by its MAC address. We tie the box to your plan and send a [portal address](/support/getting-started/#login-types) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker underneath the box (it normally starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to the Virtiora IPTV team [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Virtiora IPTV”, enter the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The channel list loads while it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Virtiora IPTV comes along on iPhone and iPad: to the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we recommended and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: put it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV uses a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has tips for using less.' },
    ],
  },
  android: {
    intro: 'Google Play carries many IPTV players for Android phones and tablets, so Virtiora IPTV can go anywhere you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops once the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player like VLC. The [Mac guide](/installation/mac/) runs along nearly the same lines.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or get VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to see every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Virtiora IPTV in a native Mac App Store player or open the playlist in VLC, as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we suggested from the Mac App Store, or get VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, type in your Virtiora IPTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `What is the best player for ${d.short}?`,
          a: 'Apps change often, so the [Virtiora IPTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} plus my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
