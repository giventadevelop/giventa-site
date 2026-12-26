'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import { PLATFORM_CLIENTS, PLATFORM_LAYERS, PLATFORM_TOOLS } from './content';
import { startFibres, type FibreEngine } from './fibres';

const ROTATE_MS = 3600;

/** Live map of the platform: who it serves, the shared core, and the tools each organization type uses. */
export default function PlatformDiagram() {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [moving, setMoving] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<FibreEngine | null>(null);
  const client = PLATFORM_CLIENTS[active];

  useEffect(() => {
    if (!rootRef.current || !canvasRef.current) return;
    const engine = startFibres(rootRef.current, canvasRef.current);
    engineRef.current = engine;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const follow = () => setMoving(!reduced.matches);
    follow();
    reduced.addEventListener('change', follow);
    return () => {
      reduced.removeEventListener('change', follow);
      engine?.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.select(active, client.tools.map((tool) => PLATFORM_TOOLS.indexOf(tool)));
  }, [active, client]);

  useEffect(() => {
    engineRef.current?.setMoving(moving);
  }, [moving]);

  useEffect(() => {
    if (chosen || !moving || !rootRef.current) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(rootRef.current);
    const timer = setInterval(() => {
      if (visible) setActive((i) => (i + 1) % PLATFORM_CLIENTS.length);
    }, ROTATE_MS);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [chosen, moving]);

  return (
    <div className="gv-map">
      <div ref={rootRef} className={moving ? 'gv-map__stage' : 'gv-map__stage is-still'}>
        <canvas ref={canvasRef} className="gv-map__fibres" aria-hidden="true" />
        <div className="gv-map__grid">
          <div className="gv-map__side">
            <h3 className="gv-map__title">Who we serve</h3>
            <div className="gv-map__col" role="group" aria-label="Organization types">
              {PLATFORM_CLIENTS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  data-in=""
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

          <div className="gv-map__hub">
            <svg data-core="" viewBox="0 0 48 48" aria-hidden="true">
              <path className="layer-3" d="M24 30L44 38L24 46L4 38Z" fill="#6A46F5" />
              <path className="layer-2" d="M24 20L44 28L24 36L4 28Z" fill="#4AA0EE" />
              <path className="layer-1" d="M24 2L40 30L24 23.5L8 30Z" fill="#3EE6C4" />
            </svg>
            <div className="gv-map__name" data-name="">
              <h3>AdwiiseAgent</h3>
              <p>One dashboard for every site</p>
            </div>
          </div>

          <div className="gv-map__side">
            <h3 className="gv-map__title" data-out-title="">What they run</h3>
            <ul className="gv-map__col gv-map__col--tools">
              {PLATFORM_TOOLS.map((tool) => (
                <li key={tool} data-out="" className={client.tools.includes(tool) ? 'gv-map__tool is-on' : 'gv-map__tool'}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="gv-map__base" data-base="" aria-label="Built into the platform">
          {PLATFORM_LAYERS.map((layer) => (
            <li key={layer.name}><Icon size={22} strokeWidth={1.7} d={layer.icon} />{layer.name}</li>
          ))}
        </ul>
      </div>
      <div className="gv-map__foot">
        <p aria-live={chosen ? 'polite' : 'off'}>{client.text}</p>
        <button type="button" className="gv-map__pause" onClick={() => setMoving((on) => !on)}>
          <Icon size={22} strokeWidth={2} d={moving ? 'M8 5v12M14 5v12' : 'M7 4l10 7-10 7z'} />
          {moving ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}
