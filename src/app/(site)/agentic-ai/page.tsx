import Link from 'next/link';
import AgentField from '@/components/site/AgentField';
import PlatformPromo from '@/components/site/PlatformPromo';
import { ClosingCta } from '@/components/site/SiteFooter';
import { CheckIcon } from '@/components/site/icons';
import { AI_FAQS, AI_LAYERS, AI_OFFERS, AI_STAGES } from '@/components/site/content';
import { pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata({
  title: 'Agentic AI services',
  description: 'Agentic frameworks, LLM integration, AI automation and knowledge assistants, built into the systems you already run and supported in production.',
  path: '/agentic-ai',
});

export default function AgenticAiPage() {
  return (
    <>
      <section className="gv-hero" style={{ minHeight: 720 }}>
        <div className="gv-hero__scene"><AgentField shape="loop" offset={1} height={720} /></div>
        <div className="gv-wrap gv-hero__in">
          <div className="gv-hero__copy">
            <h1 className="gv-display">Agentic AI that finishes the job</h1>
            <p className="gv-lead">
              We help businesses integrate agentic frameworks, LLM workflows and intelligent automation into their products and operations.
            </p>
            <Link href="/contact-us" className="gv-btn gv-btn--primary">Discuss an AI project</Link>
          </div>
          <div className="gv-hero__space" />
        </div>
      </section>

      <section className="gv-section gv-section--azure">
        <div className="gv-wrap">
          <h2 className="gv-h2">Six ways we put AI to work</h2>
          <div className="gv-grid gv-gap-top" style={{ '--gv-min': '500px', '--gv-gap': '64px 72px' } as React.CSSProperties}>
            {AI_OFFERS.map((offer) => (
              <article key={offer.id} id={offer.id} className="gv-rule" style={{ scrollMarginTop: 32 }}>
                <h3 className="gv-h3">{offer.name}</h3>
                <p className="gv-text">{offer.text}</p>
                <ul className="gv-checks">
                  {offer.items.map((item) => <li key={item} className="gv-check"><CheckIcon /><span>{item}</span></li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gv-section">
        <div className="gv-wrap gv-split gv-split--center">
          <div className="gv-stack">
            <h2 className="gv-h2">The model is one layer. We build the other four.</h2>
            <p className="gv-text gv-measure">
              A language model on its own cannot see your orders or update your ERP. The engineering around it is what makes it useful and
              safe.
            </p>
            <AgentField shape="stack" height={400} />
          </div>
          <ul className="gv-layers">
            {AI_LAYERS.map(([name, text]) => (
              <li key={name} className={name === 'Model' ? 'is-model' : undefined}><strong>{name}</strong><span>{text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <PlatformPromo />

      <section className="gv-section">
        <div className="gv-wrap">
          <h2 className="gv-h2" style={{ maxWidth: 860 }}>From one workflow to daily operations</h2>
          <ol className="gv-grid gv-gap-top gv-stages" style={{ '--gv-min': '260px', '--gv-gap': '40px 32px' } as React.CSSProperties}>
            {AI_STAGES.map(([name, text], stage) => (
              <li key={name}>
                <i aria-hidden="true">{AI_STAGES.map((_, bar) => <b key={bar} className={bar <= stage ? 'is-on' : undefined} />)}</i>
                <h3 className="gv-h3">{name}</h3>
                <p className="gv-text--sm">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="gv-section gv-section--feature">
        <div className="gv-wrap gv-split">
          <h2 className="gv-h2">Questions clients ask first</h2>
          <div className="gv-faq">
            {AI_FAQS.map(([question, answer], i) => (
              <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
