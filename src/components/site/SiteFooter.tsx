import Link from 'next/link';
import { SITE_CONTACT } from '@/lib/siteContact';

const AI_LINKS = [
  ['Agentic frameworks', '/agentic-ai#agentic-frameworks'],
  ['LLM integration', '/agentic-ai#llm-integration'],
  ['AI automation', '/agentic-ai#ai-automation'],
  ['Knowledge assistants', '/agentic-ai#knowledge-assistants'],
];
const IT_LINKS = [
  ['Custom software', '/services/web-development'],
  ['Cloud services', '/services#managed-it'],
  ['Managed IT services', '/services#managed-it'],
  ['IT support and helpdesk', '/services#managed-it'],
  ['Cyber security', '/services#managed-it'],
];

function LinkColumn({ title, links }: { title: string; links: string[][] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>{links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
    </nav>
  );
}

/** Closing call to action. Left off the contact page, which already is one. */
export function ClosingCta() {
  return (
    <section className="gv-section--lime">
      <div className="gv-wrap gv-between">
        <h2 className="gv-h2" style={{ maxWidth: 780 }}>Tell us which process to hand to an agent first.</h2>
        <Link href="/contact-us" className="gv-btn gv-btn--royal">Get a free IT consultation</Link>
      </div>
    </section>
  );
}

export default function SiteFooter() {
  return (
    <footer className="gv-footer">
      <div className="gv-wrap gv-footer__in">
        <div className="gv-grid" style={{ '--gv-min': '240px', '--gv-gap': '48px 40px' } as React.CSSProperties}>
          <div>
            <img src="/images/logos/svgs/giventa-logo.svg" alt="Giventa" width={170} height={44} className="gv-footer__logo" />
            <p className="gv-text" style={{ maxWidth: 300 }}>Agentic AI, custom software and managed IT, designed and run by one engineering team.</p>
          </div>
          <LinkColumn title="Agentic AI" links={AI_LINKS} />
          <LinkColumn title="IT services" links={IT_LINKS} />
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a></li>
              <li><a href={SITE_CONTACT.phoneTel}>{SITE_CONTACT.phone}</a></li>
              <li className="gv-text">451 W Melrose St,<br />Chicago, IL 60657</li>
            </ul>
          </div>
        </div>
        <div className="gv-footer__legal">
          <span>Copyright © {SITE_CONTACT.companyName} All rights reserved.</span>
          <nav aria-label="Account and company">
            <Link href="/sign-in">Sign in</Link>
            <Link href="/sign-up">Sign up</Link>
            <Link href="/about-us">About us</Link>
            <Link href="/services">Services</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
