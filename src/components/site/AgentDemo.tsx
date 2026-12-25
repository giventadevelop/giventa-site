'use client';

import { useState } from 'react';
import { AGENT_FLOWS } from './content';

const STEP_ICONS = [
  'M9 14h10M9 10h10M9 18h6',
  'M9 10h4v8h6M16 15l3 3-3 3',
  'M11 9l-3 5 3 5M17 9l3 5-3 5',
  'M14 9v6M14 19v.1',
  'M9 14.500l3.500 3.500 6.500-7.500',
];
/** The step where the agent waits for a person. */
const HUMAN_STEP = 3;

export default function AgentDemo() {
  const [active, setActive] = useState(0);
  const flow = AGENT_FLOWS[active];

  return (
    <div className="gv-demo">
      <div className="gv-demo__tabs" role="group" aria-label="Example workflows">
        {AGENT_FLOWS.map((item, i) => (
          <button key={item.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="gv-demo__body">
        <div className="gv-demo__ask">
          <div>
            <small>A request arrives</small>
            <p>{flow.request}</p>
          </div>
          <div>
            <span className="gv-text--sm">Systems the agent can use</span>
            <ul className="gv-tools">
              {flow.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
        </div>
        <ol className="gv-steps">
          {flow.steps.map(([title, text], i) => (
            <li key={title} className={i === HUMAN_STEP ? 'is-human' : undefined}>
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="14" cy="14" r="12.5" strokeWidth="1.5" />
                <path d={STEP_ICONS[i]} fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div><strong>{title}</strong><span>{text}</span></div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
