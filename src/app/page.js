import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Virtiora IPTV · Best IPTV Subscription with 4K & Free Trial';
const description =
  'Virtiora IPTV makes the best IPTV subscription simple: 50,000+ live channels and 200,000+ VOD titles in 4K for the USA, Canada and Europe, plus a free trial.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, soft dark overlay, centred copy */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-friends-sofa.webp"
          alt="Two friends sharing popcorn on a teal sofa while they watch a show, streamed with a Virtiora IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'The Virtiora IPTV service'}
          </p>
          <h1 id="hero-title">
            Tonight’s match, the new series and every film you missed: one IPTV subscription
          </h1>
          <p className="lead">
            Virtiora IPTV brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to the <Link href="/devices/">TV, stick or phone in your home</Link>, in up to 4K and backed by 99.9% server uptime. Each device has a <Link href="/installation/">setup guide</Link>, and a free trial lets you test it before paying.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Your Virtiora IPTV subscription, in three lengths" id="plans-title">
            Each plan carries the full [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [24/7 support](/support/). Choose 3, 6 or 12 months; the longer the plan, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facts strip (after the plans) */}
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

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="What the Virtiora IPTV player looks like" id="gallery-title">
            Real captures from a player app: a baseball package, local network stations, new films and a Dutch Ultra HD group. All of it comes with one [Virtiora IPTV plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see this on your own TV?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check that your <Link href="/devices/">device</Link> is supported, or ask whether a channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from order to first channel" id="how-title">
            No installer, no dish and no box to rent. A [supported device](/devices/) and a home internet line are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live TV and on-demand, grouped so you find things quickly" id="cats-title">
            Sport, films, news, kids and world TV each have a home of their own, so tonight’s match or the next episode is only a few clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you already own" id="devices-title">
            Virtiora works on a [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Read the setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start an IPTV business with Virtiora IPTV</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and set your own prices. One credit covers one month of one connection, and the smallest pack is {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A panel of your own</strong> for creating, renewing and tracking client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> ranging from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> to the Virtiora IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before subscribing" id="faq-title">
              Brief answers to the usual questions. The [full FAQ](/faq/) and the [support centre](/support/) go into more detail.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads to finish before you buy" id="blog-title">
            Practical, in-depth articles from the Virtiora IPTV team. See them all on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Make the next film night easy"
        text="Pick a plan now, or [request a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Virtiora IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
