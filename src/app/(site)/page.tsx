import Link from 'next/link';
import AgentDemo from '@/components/site/AgentDemo';
import HomeHero from '@/components/site/HomeHero';
import PlatformPromo from '@/components/site/PlatformPromo';
import ProjectCards from '@/components/site/ProjectCards';
import { ClosingCta } from '@/components/site/SiteFooter';
import { SparkIcon } from '@/components/site/icons';
import { INSIGHTS, TECHNOLOGY } from '@/components/site/content';
import { SERVICE_DETAILS } from '@/lib/serviceDetails';
import { SITE_DESCRIPTION, pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata({ description: SITE_DESCRIPTION, path: '/' });

const SERVICES = [
  {
    href: '/agentic-ai',
    title: 'AI Development',
    summary: 'Intelligent products with agentic frameworks, LLM integrations and AI automation tailored to your workflows.',
    aiShort: 'Our lead practice, from first pilot to production support',
  },
  ...SERVICE_DETAILS.map((service) => ({ ...service, href: `/services/${service.slug}` })),
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="gv-section gv-section--line">
        <div className="gv-wrap">
          <div className="gv-split gv-split--end">
            <h2 className="gv-h2">An agent does the work. Your team keeps the final say.</h2>
            <p className="gv-text gv-measure">
              A chatbot answers questions. An agent reads the request, plans the steps, uses your business systems and asks for approval
              where it matters. Pick a workflow to see one run.
            </p>
          </div>
          <AgentDemo />
        </div>
      </section>

      <PlatformPromo />

      <section className="gv-section gv-section--azure">
        <div className="gv-wrap">
          <div className="gv-between">
            <h2 className="gv-h2" style={{ maxWidth: 800 }}>Professional IT services, with AI in every one</h2>
            <Link href="/services" className="gv-link">View all services</Link>
          </div>
          <div className="gv-list">
            {SERVICES.map((service) => (
              <Link key={service.href} href={service.href}>
                <h3 className="gv-h3">{service.title}</h3>
                <span className="gv-text--sm">{service.summary}</span>
                <span className="gv-check"><SparkIcon /><span>{service.aiShort}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gv-section">
        <div className="gv-wrap">
          <div className="gv-split gv-split--end">
            <h2 className="gv-h2">AI integration projects we take on</h2>
            <p className="gv-text gv-measure">
              Every software solution must be deeply integrated into the existing tech environment. These are the projects where that pays
              off first.
            </p>
          </div>
          <ProjectCards />
        </div>
      </section>

      <section className="gv-section gv-section--line">
        <div className="gv-wrap gv-split">
          <h2 className="gv-h2 gv-h2--sm">Technology we deliver on</h2>
          <dl className="gv-tech">
            {TECHNOLOGY.map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="gv-section gv-section--cobalt">
        <div className="gv-wrap">
          <h2 className="gv-h2">From our engineers</h2>
          <div className="gv-grid gv-gap-top" style={{ '--gv-gap': '40px' } as React.CSSProperties}>
            {INSIGHTS.map(([title, text]) => (
              <article key={title} className="gv-rule">
                <h3 className="gv-h3">{title}</h3>
                <p className="gv-text--sm">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
