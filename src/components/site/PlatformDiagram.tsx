'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import { PLATFORM_CLIENTS, PLATFORM_LAYERS, PLATFORM_TOOLS } from './content';

const HEIGHT = 424;
const NODE = 46;
const WIDTH = 64;
const ROTATE_MS = 3200;

/** Middle of row `i` when `count` rows are spread over the diagram height. */
const rowCentre = (i: number, count: number) => NODE / 2 + (i * (HEIGHT - NODE)) / (count - 1);

/** Right-angled wire with rounded corners between a row and the hub. */
function wire(from: number, to: number): string {
  const mid = WIDTH / 2;
  const gap = to - from;
  if (Math.abs(gap) < 1) return `M0 ${from}H${WIDTH}`;
  const r = Math.min(10, Math.abs(gap) / 2);
  const s = Math.sign(gap);
  return `M0 ${from}H${mid - r}Q${mid} ${from} ${mid} ${from + s * r}V${to - s * r}Q${mid} ${to} ${mid + r} ${to}H${WIDTH}`;
}

const IN_WIRES = PLATFORM_CLIENTS.map((_, i) => wire(rowCentre(i, PLATFORM_CLIENTS.length), HEIGHT / 2));
const OUT_WIRES = PLATFORM_TOOLS.map((_, i) => wire(HEIGHT / 2, rowCentre(i, PLATFORM_TOOLS.length)));

const Drop = () => (
  <svg className="gv-map__drop" viewBox="0 0 100 44" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <path d="M50 0V44" />
    <path d="M50 0V44" pathLength={100} className="pulse" />
  </svg>
);

/** Who the platform serves, what it handles and which tools each organization type uses. */
export default function PlatformDiagram() {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const client = PLATFORM_CLIENTS[active];

  useEffect(() => {
    if (chosen || !rootRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(rootRef.current);
    const timer = setInterval(() => {
      if (visible && !reduced.matches) setActive((i) => (i + 1) % PLATFORM_CLIENTS.length);
    }, ROTATE_MS);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [chosen]);

  return (
    <div ref={rootRef} className="gv-map">
      <div className="gv-map__grid">
        <div>
          <h3 className="gv-map__title">Who we serve</h3>
          <div className="gv-map__col" role="group" aria-label="Organization types">
            {PLATFORM_CLIENTS.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className="gv-map__client"
                aria-pressed={i === active}
                onClick={() => {
                  setChosen(true);
                  setActive(i);
                }}
              >
                <Icon size={22} strokeWidth={1.7} d={item.icon} />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div aria-hidden="true">
          <p className="gv-map__title gv-map__wires" style={{ height: 'auto' }}>&nbsp;</p>
          <svg className="gv-map__wires" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
            {IN_WIRES.map((d, i) => <path key={i} d={d} />)}
            <path d={IN_WIRES[active]} className="is-on" />
            <path key={active} d={IN_WIRES[active]} pathLength={100} className="pulse" />
          </svg>
          <Drop />
        </div>

        <div>
          <h3 className="gv-map__title">The platform</h3>
          <div className="gv-map__hub">
            <img src="/images/logos/adwiise-agent/adwiise-agent-mark.svg" alt="" width={84} height={84} />
            <strong>AdwiiseAgent</strong>
            <span>One dashboard for every site</span>
            <ul>{PLATFORM_LAYERS.map((layer) => <li key={layer}>{layer}</li>)}</ul>
          </div>
        </div>

        <div aria-hidden="true">
          <p className="gv-map__title gv-map__wires" style={{ height: 'auto' }}>&nbsp;</p>
          <svg className="gv-map__wires" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
            {OUT_WIRES.map((d, i) => <path key={i} d={d} />)}
            {PLATFORM_TOOLS.map((tool, i) => client.tools.includes(tool) && <path key={tool} d={OUT_WIRES[i]} className="is-on is-out" />)}
            {PLATFORM_TOOLS.map((tool, i) => client.tools.includes(tool) && <path key={`${active}-${tool}`} d={OUT_WIRES[i]} pathLength={100} className="pulse" />)}
          </svg>
          <Drop />
        </div>

        <div>
          <h3 className="gv-map__title">What they run</h3>
          <ul className="gv-map__col gv-map__col--tools">
            {PLATFORM_TOOLS.map((tool) => (
              <li key={tool} className={client.tools.includes(tool) ? 'gv-map__tool is-on' : 'gv-map__tool'}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="gv-map__note" aria-live={chosen ? 'polite' : 'off'}>{client.text}</p>
    </div>
  );
}
