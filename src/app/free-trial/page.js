import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Virtiora IPTV Free Trial: Test 50,000+ Channels First';
const description =
  'Virtiora IPTV free trial: check 50,000+ channels, 200,000+ VOD titles and the best IPTV subscription picture in 4K on your own TV before paying. No card needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer a few short questions', text: 'Your device, your player app and the channels you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it through WhatsApp', text: 'The form opens WhatsApp with your answers already typed in. All that is left is pressing send.' },
  { icon: 'play', title: 'Watch, then decide', text: 'We reply with trial access. See how the picture behaves on your own TV and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Ask for your free Virtiora IPTV trial"
        lead="The test that counts happens in your own living room, with your TV, your broadband and the channels you really watch. Virtiora IPTV gives a free trial on request, with no card and no commitment. Pick a [plan](/pricing/) afterwards only if you liked what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the trial runs">
            <h2 className="heading-style trial-aside__title">How the trial runs</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> To get ready, read the <Link href="/blog/choose-iptv-plan/">plan guide</Link> and the <Link href="/installation/">setup guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">About the trial</span>
            <h2 id="tfaq-title">Trial questions</h2>
            <p>Something else on your mind? <Link href="/contact/">Talk to the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
