import AgentField from '@/components/site/AgentField';
import PracticeTabs from '@/components/site/PracticeTabs';
import { ClosingCta } from '@/components/site/SiteFooter';
import { STRENGTHS, VALUES } from '@/components/site/content';
import { pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata({
  title: 'About us',
  description: 'Giventa is a partner to enterprises, SMEs and technology challengers, with engineers, consultants and AI specialists on one team.',
  path: '/about-us',
});

export default function AboutUsPage() {
  return (
    <>
      <section className="gv-hero" style={{ minHeight: 700 }}>
        <div className="gv-hero__scene"><AgentField shape="globe" offset={1.85} height={700} /></div>
        <div className="gv-wrap gv-hero__in">
          <div className="gv-hero__copy">
            <h1 className="gv-display" style={{ fontSize: 'clamp(42px, 4.7vw, 68px)' }}>We listen.<br />We advise.<br />We design, together.</h1>
            <p className="gv-lead">Success is measured by results, the most important being how our clients feel about their experience with us.</p>
          </div>
          <div className="gv-hero__space" />
        </div>
      </section>

      <section className="gv-section gv-section--azure">
        <div className="gv-wrap">
          <p className="gv-statement">
            Giventa is a partner to enterprises, SMEs and technology challengers. We bring software engineers, consultants and AI specialists
            together, so the people who advise you are the people who build.
          </p>
          <div className="gv-grid gv-gap-top" style={{ '--gv-min': '240px', '--gv-gap': '36px 32px' } as React.CSSProperties}>
            {STRENGTHS.map(([name, text]) => (
              <div key={name} className="gv-rule"><h2 className="gv-h3">{name}</h2><p className="gv-text">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="gv-section">
        <div className="gv-wrap">
          <h2 className="gv-h2">What we actually do</h2>
          <PracticeTabs />
        </div>
      </section>

      <section className="gv-section gv-section--line">
        <div className="gv-wrap">
          <h2 className="gv-h2" style={{ maxWidth: 820 }}>Experience. Execution. Excellence.</h2>
          <div className="gv-grid gv-gap-top" style={{ '--gv-min': '340px', '--gv-gap': '16px' } as React.CSSProperties}>
            {VALUES.map(([name, text]) => (
              <article key={name} className="gv-card"><h3 className="gv-h3">{name}</h3><p className="gv-text--sm">{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
