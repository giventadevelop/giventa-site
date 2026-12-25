import { ArrowIcon } from './icons';
import { PLATFORM_URL } from './content';
import PlatformDiagram from './PlatformDiagram';

/** Promo for AdwiiseAgent, Giventa's own platform, in the product's own colours. */
export default function PlatformPromo() {
  return (
    <section className="gv-promo" aria-labelledby="platform-promo-title">
      <div className="gv-wrap gv-promo__in">
        <div className="gv-stack">
          <img src="/images/logos/adwiise-agent/adwiise-agent-logo-on-dark.png" alt="AdwiiseAgent" width={840} height={231} className="gv-promo__logo" />
          <h2 id="platform-promo-title" className="gv-h2">Meet AdwiiseAgent, our agentic AI hosting platform</h2>
          <p className="gv-promo__text">
            AdwiiseAgent is the platform Giventa builds and runs for organizations that need more than a website. Each one gets a branded
            site on its own domain in days, not months. One dashboard manages events, tickets, payments and media, with built-in AI tools
            to speed up the routine work. You focus on your people while we keep the platform running.
          </p>
          <div className="gv-row" style={{ columnGap: 26 }}>
            <a href={PLATFORM_URL} className="gv-btn gv-btn--yellow" aria-label="Learn more about AdwiiseAgent">Learn more <ArrowIcon size={20} /></a>
            <a href={PLATFORM_URL} className="gv-promo__link">www.adwiiseagent.ai</a>
          </div>
        </div>
        <PlatformDiagram />
      </div>
    </section>
  );
}
