import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Virtiora IPTV About Us: The Team Behind the Service';
const description =
  'Virtiora IPTV explained: who runs the service and how it works, with 50,000+ channels, 200,000+ VOD titles in 4K and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with the facts in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'Virtiora IPTV plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers one device only, so you read just the steps that apply.' },
  { icon: 'chat', title: 'Replies from real people', text: 'Your message reaches a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Virtiora IPTV"
        lead="Virtiora IPTV is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, with no cable contract, no dish and no technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-friends-sofa.webp" alt="Two friends sharing popcorn on a sofa during a film, the kind of evening Virtiora IPTV is built for" width={2600} height={1500} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              We send live channels and an on-demand library through your home internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the whole line-up appears sorted by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Few homes watch on a single screen any more. A match runs in the lounge, someone follows a series on a tablet and the news plays on a phone. Virtiora IPTV is shaped around that: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
            <h2>About the name</h2>
            <p>
              The brand is Virtiora IPTV. Some people type Virtiora, Virtiora TV or VirtioraTV into a search box; whichever way you spell it, you end up on this website.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Virtiora IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four principles we work by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            Virtiora IPTV serves viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions plus packages from the rest of the world. Looking for something particular? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, with a panel of their own and the freedom to set prices.
          </p>
          <h2>Rights holders are respected</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Would you like to speak to the team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
