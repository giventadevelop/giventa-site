import { ArrowIcon } from './icons';
import { PLATFORM_URL } from './content';

/** Promo for AdwiiseAgent, Giventa's own platform. */
export default function PlatformPromo() {
  return (
    <section className="gv-section--lime gv-promo" aria-labelledby="platform-promo-title">
      <div className="gv-wrap gv-split gv-split--center">
        <div className="gv-stack">
          <h2 id="platform-promo-title" className="gv-h2">Meet AdwiiseAgent, our agentic AI hosting platform</h2>
          <p>
            AdwiiseAgent is the platform Giventa builds and runs for organizations that need more than a website. Communities, schools,
            churches, sports teams and event organizers get a branded site on their own domain in days. One dashboard manages events,
            tickets, payments and media, with built-in AI tools to speed up the routine work. You focus on your people while we keep the
            platform running.
          </p>
          <div className="gv-row">
            <a href={PLATFORM_URL} className="gv-btn gv-btn--royal" aria-label="Learn more about AdwiiseAgent">Learn more <ArrowIcon size={20} /></a>
            <a href={PLATFORM_URL} className="gv-link">adwiiseagent.ai</a>
          </div>
        </div>
        <svg role="img" aria-label="One AdwiiseAgent dashboard running websites for a school, a church, a sports team and an event" viewBox="0 0 620 440" className="gv-promo__art">
        <path d="M310 220 L118 92 M310 220 L502 92 M310 220 L118 348 M310 220 L502 348" stroke="#0B3B8C" strokeWidth="3" strokeDasharray="1 10" strokeLinecap="round" fill="none" />
        <g>
        <rect x="10" y="24" width="200" height="132" rx="10" fill="#0B3B8C" /><path d="M10 52h200" stroke="#3A74C8" strokeWidth="2" /><circle cx="28" cy="38" r="4" fill="#C6E21A" /><circle cx="42" cy="38" r="4" fill="#7FB0EE" /><text x="28" y="90" fill="#F2F8FF" fontSize="21" fontWeight="640">Schools</text><path d="M28 112h112M28 130h72" stroke="#7FB0EE" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g>
        <rect x="410" y="24" width="200" height="132" rx="10" fill="#1257BC" /><path d="M410 52h200" stroke="#5E9BEA" strokeWidth="2" /><circle cx="428" cy="38" r="4" fill="#C6E21A" /><circle cx="442" cy="38" r="4" fill="#A9CEFF" /><text x="428" y="90" fill="#F2F8FF" fontSize="21" fontWeight="640">Churches</text><path d="M428 112h90M428 130h130" stroke="#A9CEFF" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g>
        <rect x="10" y="284" width="200" height="132" rx="10" fill="#1257BC" /><path d="M10 312h200" stroke="#5E9BEA" strokeWidth="2" /><circle cx="28" cy="298" r="4" fill="#C6E21A" /><circle cx="42" cy="298" r="4" fill="#A9CEFF" /><text x="28" y="350" fill="#F2F8FF" fontSize="21" fontWeight="640">Sports teams</text><path d="M28 372h130M28 390h84" stroke="#A9CEFF" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g>
        <rect x="410" y="284" width="200" height="132" rx="10" fill="#0B3B8C" /><path d="M410 312h200" stroke="#3A74C8" strokeWidth="2" /><circle cx="428" cy="298" r="4" fill="#C6E21A" /><circle cx="442" cy="298" r="4" fill="#7FB0EE" /><text x="428" y="350" fill="#F2F8FF" fontSize="21" fontWeight="640">Events</text><path d="M428 372h76M428 390h118" stroke="#7FB0EE" strokeWidth="5" strokeLinecap="round" />
        </g>
        <rect x="212" y="172" width="196" height="96" rx="14" fill="#082E70" />
        <text x="310" y="214" textAnchor="middle" fill="#C6E21A" fontSize="23" fontWeight="680">AdwiiseAgent</text>
        <text x="310" y="242" textAnchor="middle" fill="#F2F8FF" fontSize="17">One dashboard</text>
        </svg>
      </div>
    </section>
  );
}
