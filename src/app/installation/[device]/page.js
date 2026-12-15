import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Virtiora IPTV on Firestick and Fire TV: get a player from the Amazon Appstore, sign in and open 50,000+ channels in up to 4K. Short steps, 24/7 WhatsApp help.',
  'android-tv': 'Virtiora IPTV on Android TV and Google TV: add a Google Play player, type your login and stream live TV and 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'Virtiora IPTV on a Samsung Smart TV with no extra box: pick a player in Samsung Apps, link your playlist and watch 4K channels with the EPG guide.',
  'lg-tv': 'Virtiora IPTV on an LG webOS TV: install a player, connect your playlist and stream sport, news and films without extra hardware. Quick fixes included.',
  'apple-tv': 'Virtiora IPTV on Apple TV: get a player from the App Store, sign in with the Siri Remote and watch live channels and 4K films on tvOS.',
  mag: 'Virtiora IPTV on a MAG box: send the MAC address, enter the portal URL, restart and the channel list loads with the EPG. Error fixes included.',
  iphone: 'Virtiora IPTV on iPhone and iPad: install a player, sign in and take live TV and series with you, then AirPlay to the TV at home. Fast setup.',
  android: 'Virtiora IPTV on Android phones and tablets: install a Google Play player, sign in and watch live TV and films anywhere, or cast to a TV in one tap.',
  windows: 'Virtiora IPTV on a Windows PC: use a Microsoft Store player or VLC with your M3U link for live TV and 4K films. Steps and fixes for common errors.',
  mac: 'Virtiora IPTV on a Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ live channels and 200,000+ VOD titles.',
};

const guideTitle = (name) => {
  const long = `Virtiora IPTV on ${name}: Easy Setup Guide`;
  return long.length <= 60 ? long : `Virtiora IPTV on ${name}: Setup`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Virtiora IPTV setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Ask for live help
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up Virtiora IPTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Fixing {g.device.short} problems</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send your device model with a photo of the screen, or look in the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Also useful</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U and MAG logins</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Choose a [Virtiora IPTV plan](/pricing/) or [ask for a free trial](/free-trial/). Your login arrives on WhatsApp once the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the team"
      />
    </>
  );
}
