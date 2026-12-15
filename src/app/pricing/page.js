import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Virtiora IPTV Plans & Prices: 3, 6 or 12 Months from $35';
const description =
  'Virtiora IPTV pricing for the best IPTV subscription: three plan lengths from $35, each with 50,000+ channels, 200,000+ VOD in 4K, a trial and 5-day refunds.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Plans', sub: `From ${from}` },
    { href: '#builder', n: '2', label: 'Plan builder', sub: 'Choose step by step' },
    { href: '#trial', n: '3', label: 'Free trial', sub: 'Costs nothing' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Virtiora IPTV prices for 3, 6 and 12 months"
        lead="Every Virtiora IPTV plan has the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the EPG guide, [setup guides](/installation/) and 24/7 WhatsApp support. You only decide the length and the number of screens, and longer plans cost less a month."
      >
        <nav className="jump jump--three" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="Select your Virtiora IPTV plan" id="all-title">
            Flip the switch to see prices for 1, 2 or 3 screens. Two screens cost 10% less than two single plans, and each card lists what is included.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Prefer to build your plan in two steps?" id="builder-title">
            Choose the screens, then the months. The total and the monthly cost update as you click, and the button sends your exact plan and price to the team on WhatsApp.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Test Virtiora IPTV before you pay" id="inc-title">
              Tell the team which device you use and which channels matter most, and your trial access arrives on WhatsApp. No card, no commitment.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Write on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Thinking of reselling?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> runs on credit packs from {formatMoney(resellerConfig.packages[0].price)}, not on retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Looking for something else? The [complete FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Torn between two plans? Ask us."
        text="Tell us who watches and on which devices, and we will suggest a fit. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
