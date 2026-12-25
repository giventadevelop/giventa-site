import Link from 'next/link';
import AgentField from '@/components/site/AgentField';
import { ClosingCta } from '@/components/site/SiteFooter';
import { Icon } from '@/components/site/icons';
import { MANAGED_IT } from '@/components/site/content';
import { SERVICE_DETAILS } from '@/lib/serviceDetails';
import { pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata({
  title: 'IT services',
  description: 'AI development, web and mobile apps, UI/UX design, QA, IT consultancy, dedicated teams and managed IT, delivered end to end by Giventa.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <section className="gv-hero" style={{ minHeight: 640 }}>
        <div className="gv-hero__scene"><AgentField shape="stack" offset={1.25} height={640} /></div>
        <div className="gv-wrap gv-hero__in">
          <div className="gv-hero__copy">
            <h1 className="gv-display">IT services, engineered end to end</h1>
            <p className="gv-lead">From discovery through deployment, we deliver complete IT solutions tailored to your business goals and timeline.</p>
          </div>
          <div className="gv-hero__space" />
        </div>
      </section>

      <section className="gv-section--lime">
        <div className="gv-wrap gv-split">
          <h2 className="gv-display">AI Development</h2>
          <div className="gv-stack">
            <p style={{ fontSize: 22, lineHeight: 1.45 }}>
              Build intelligent products with agentic frameworks, LLM integrations and AI automation tailored to your workflows. We take the
              work from first pilot to production, with monitoring and guardrails included.
            </p>
            <Link href="/agentic-ai" className="gv-btn gv-btn--royal">Explore agentic AI</Link>
          </div>
        </div>
      </section>

      <div className="gv-section--azure" style={{ paddingBlock: '56px 96px' }}>
        <div className="gv-wrap">
          {SERVICE_DETAILS.map((service) => (
            <article key={service.slug} id={service.slug} className="gv-service">
              <div>
                <h2 className="gv-h2"><Link href={`/services/${service.slug}`}>{service.title}</Link></h2>
                <p>{service.summary}</p>
                <Link href={`/services/${service.slug}`} className="gv-link gv-link--lime" aria-label={`Ask about ${service.title}`}>Ask about this service</Link>
              </div>
              <p className="gv-text--sm">{service.body.join(' ')}</p>
              <div className="gv-note"><strong>What AI adds</strong>{service.ai}</div>
            </article>
          ))}
        </div>
      </div>

      <section className="gv-section" id="managed-it">
        <div className="gv-wrap">
          <div className="gv-split gv-split--end">
            <h2 className="gv-h2">Managed IT that keeps you running</h2>
            <p className="gv-text gv-measure">
              We help you adopt modern platforms, cloud services and security practices that keep your infrastructure resilient.
            </p>
          </div>
          <div className="gv-grid gv-gap-top" style={{ '--gv-min': '290px', '--gv-gap': '16px' } as React.CSSProperties}>
            {MANAGED_IT.map((item) => (
              <article key={item.name} className="gv-card gv-card--icon">
                <Icon size={44} d={item.icon} />
                <div><h3 className="gv-h3">{item.name}</h3><p className="gv-text--sm">{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
