/** AI integration project types shown on the home page. */
export default function ProjectCards() {
  return (
    <div className="gv-grid gv-gap-top" style={{ '--gv-min': '500px' } as React.CSSProperties}>
      <article className="gv-card gv-card--project gv-card--feature">
        <svg role="img" aria-label="Documents feeding one searchable answer" viewBox="0 0 520 170" fill="none" stroke="#A9CEFF" strokeWidth="2"><rect x="8" y="14" width="86" height="40" rx="5" /><rect x="8" y="66" width="86" height="40" rx="5" /><rect x="8" y="118" width="86" height="40" rx="5" /><path d="M94 34h60c30 0 30 52 60 52M94 86h120M94 138h60c30 0 30-52 60-52" /><circle cx="250" cy="86" r="36" fill="#0B3B8C" /><circle cx="250" cy="86" r="10" fill="#C6E21A" stroke="none" /><path d="M286 86h56" /><rect x="342" y="38" width="170" height="96" rx="8" fill="#0B3B8C" /><path d="M362 64h116M362 84h130M362 104h70" strokeLinecap="round" /></svg>
        <h3 className="gv-h3">Company knowledge assistant</h3>
        <p className="gv-text--sm">Staff ask in plain language and get answers drawn from your policies, contracts and wikis, with a link to each source and access rights respected.</p>
      </article>
      <article className="gv-card gv-card--project">
        <svg role="img" aria-label="An agent layer sitting between a legacy system and new channels" viewBox="0 0 520 170" fill="none" stroke="#A9CEFF" strokeWidth="2"><rect x="8" y="112" width="504" height="46" rx="6" /><path d="M60 135h90M180 135h60M270 135h120" strokeLinecap="round" /><rect x="70" y="60" width="380" height="32" rx="6" fill="#C6E21A" stroke="none" /><path d="M130 92v20M260 92v20M390 92v20M130 60V44M260 60V44M390 60V44" /><rect x="90" y="10" width="80" height="34" rx="5" /><rect x="220" y="10" width="80" height="34" rx="5" /><rect x="350" y="10" width="80" height="34" rx="5" /></svg>
        <h3 className="gv-h3">AI layer on Java and legacy systems</h3>
        <p className="gv-text--sm">We expose your Spring Boot services and older applications as safe, logged tools an agent can call, so you gain AI without a rewrite.</p>
      </article>
      <article className="gv-card gv-card--project">
        <svg role="img" aria-label="A product screen with a built-in assistant" viewBox="0 0 520 170" fill="none" stroke="#A9CEFF" strokeWidth="2"><rect x="60" y="8" width="400" height="180" rx="10" /><path d="M60 38h400M320 38v140" /><path d="M84 64h120M84 84h200M84 104h170M84 124h200" strokeLinecap="round" /><rect x="340" y="56" width="100" height="30" rx="6" /><rect x="360" y="98" width="80" height="30" rx="6" fill="#C6E21A" stroke="none" /></svg>
        <h3 className="gv-h3">Assistants inside your web or mobile app</h3>
        <p className="gv-text--sm">Next.js, iOS and Android features that let customers search, configure and complete tasks by describing what they need.</p>
      </article>
      <article className="gv-card gv-card--project gv-card--azure">
        <svg role="img" aria-label="A model output passing through checks before release" viewBox="0 0 520 170" fill="none" stroke="#A9CEFF" strokeWidth="2"><path d="M8 86h504" strokeDasharray="2 9" strokeLinecap="round" /><path d="M120 22v128M260 22v128M400 22v128" strokeWidth="8" strokeLinecap="round" stroke="#A9CEFF" /><circle cx="50" cy="86" r="14" fill="#1257BC" /><circle cx="190" cy="86" r="14" fill="#1257BC" /><circle cx="330" cy="86" r="14" fill="#1257BC" /><circle cx="465" cy="86" r="20" fill="#C6E21A" stroke="none" /><path d="M456 86l6 6 11-12" stroke="#0A2348" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h3 className="gv-h3">Production LLM pipelines</h3>
        <p className="gv-text--sm">Monitoring, guardrails and test sets around every model call, so quality, cost and return are measured from the first release.</p>
      </article>
    </div>
  );
}
