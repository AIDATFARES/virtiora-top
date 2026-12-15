import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-15';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Virtiora IPTV”, “we”, “us”)` : 'Virtiora IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Virtiora IPTV Terms of Service: Orders, Screens & Use',
    metaDescription: 'Virtiora IPTV terms of service for the best IPTV subscription: how an order is confirmed, the screens each plan allows, household use, refunds and support.',
    description: 'The rules that apply when you visit this website or take out a Virtiora IPTV plan.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to every visitor of ${domain} and to every subscription provided by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we provide', p: ['Virtiora IPTV gives you access to a television service delivered over the internet. When an order is confirmed we send a login that you enter in a compatible player app made by a third party. We neither build nor control those apps.', 'The channel and VOD line-up changes over time. If a certain channel matters to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. This website collects no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment options in the chat once you order.'] },
      { h: '4. Screens and household use', p: ['Every plan lets a set number of screens play together. You may install the player on more devices, yet only that number can stream at one time.', 'Your login is meant for your own household. Passing it to people outside your home, selling it on or publishing it online is forbidden, and such lines may be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for unlawful purposes, not to disrupt it, not to record or redistribute streams, and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running well, but the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot guarantee uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, Virtiora IPTV is not liable for indirect or consequential loss arising from use of the service. Nothing in these terms removes your legal rights as a consumer.'] },
      { h: '10. Changes to the terms', p: ['We may revise these terms from time to time. The date at the top of the page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can be sent to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Virtiora IPTV Privacy Policy: No Accounts or Tracking',
    metaDescription: 'Virtiora IPTV privacy policy: no customer accounts or tracking cookies, forms that only open WhatsApp, the small amount of data we keep and your rights.',
    description: 'What this website and the Virtiora IPTV team collect, why we collect it and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data on the website', p: ['The website has no customer accounts and does not keep what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as your IP address, browser type and the pages requested, so the site can be delivered securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If this changes, we will update this policy and ask for consent where the law requires.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device’s MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may be revised. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Virtiora IPTV Refund Policy: 5 Days for Technical Faults',
    metaDescription: 'Virtiora IPTV refund policy: report a technical fault within 5 days of buying and, if support cannot solve it, you can ask for your money back. Full conditions.',
    description: 'When a Virtiora IPTV subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Check before you pay', p: ['Read the [setup guide](/installation/) for your device, and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of buying. If we cannot solve it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Cases not covered', p: ['Refunds apply to faults on our side that support cannot resolve. They normally do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Help comes first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/fix-iptv-buffering/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money returns', p: ['Approved refunds go back through the original payment method wherever possible. The time it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Virtiora IPTV DMCA & Copyright Policy: Notices Explained',
    metaDescription: 'Virtiora IPTV DMCA and copyright policy: how rights holders file a notice, what it must contain, how counter-notices work and how repeat infringers are treated.',
    description: 'How rights holders can raise a copyright concern with Virtiora IPTV, and how counter-notices are dealt with.',
    sections: [
      { h: '1. Where we stand', p: ['Virtiora IPTV respects the rights of content owners and expects its customers to do likewise. We review each copyright notice and act on valid ones, which can include removing or disabling access to the material concerned.'] },
      { h: '2. Filing a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, you may reply with a counter-notice containing your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
