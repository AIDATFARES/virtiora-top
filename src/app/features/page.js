import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Virtiora IPTV Features: 4K, EPG and Three Login Types';
const description =
  'Virtiora IPTV features of the best IPTV subscription for many homes: 50,000+ channels, 200,000+ VOD, 4K, an EPG, Xtream, M3U or MAG login and 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live television with a guide that is easy to read',
    text: 'Channels are sorted by type and country, each with its logo and the programme on air. Move between sport, news and entertainment with the remote, and keep your favourites at the top.',
    points: ['50,000+ live channels', 'Now and next shown in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/vr-ny-local-news.webp',
    alt: 'Virtiora IPTV player with New York network stations in a list and a live local broadcast in the window',
    w: 1920,
    h: 1027,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ on-demand titles for when live can wait',
    text: 'Films and series sit in sections of their own, with artwork and ratings. Episodes follow the season order, and most players pick up from the minute you stopped.',
    points: ['Films and complete series', 'Artwork, ratings and short plots', 'Resume where you left off in most apps'],
    image: '/images/player/vr-spiderman-vod.webp',
    alt: 'Virtiora IPTV player opening a film from a 4K movies category, with the category list on the left',
    w: 1920,
    h: 1017,
  },
  {
    eyebrow: 'Live sport',
    title: 'A match for every evening',
    text: 'Basketball, hockey, baseball, football and motorsport have their own groups, and many games get a channel to themselves, which makes the right one quick to spot.',
    points: ['Sports networks and one-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/vr-mlb-package.webp',
    alt: 'Virtiora IPTV player showing a baseball package with each game on its own channel and a pitcher in the live window',
    w: 1920,
    h: 1018,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Virtiora IPTV"
        lead="A Virtiora IPTV subscription joins live TV, an on-demand library, a TV guide and a choice of login types. Below is what each part means day to day, so you know what is included before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every plan" id="all-features-title">
            Every [plan](/pricing/) includes all of them, whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            You receive the login that suits your device. The [login types help article](/support/getting-started/#login-types) covers all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the groups, the EPG and the VOD library in one go, which is why most modern players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Put each feature to the test on your TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a trial"
      />
    </>
  );
}
