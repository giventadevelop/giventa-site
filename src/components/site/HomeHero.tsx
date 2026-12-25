'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AgentField, { type AgentFieldShape } from './AgentField';
import { HERO_SCENES } from './content';

const ROTATE_MS = 7000;

export default function HomeHero() {
  const [shape, setShape] = useState<AgentFieldShape>('wave');
  const chosen = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = setInterval(() => {
      if (chosen.current || reduced.matches) return;
      setShape((now) => HERO_SCENES[(HERO_SCENES.findIndex((s) => s.shape === now) + 1) % HERO_SCENES.length].shape);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="gv-hero gv-hero--home">
      <div className="gv-hero__scene gv-hero__scene--top">
        <AgentField shape={shape} offset={0.95} height={1000} />
      </div>
      <div className="gv-wrap gv-hero__in">
        <div className="gv-hero__copy">
          <h1 className="gv-display">AI agents, built into the systems you run</h1>
          <p className="gv-lead">
            Giventa brings a deep pool of expert engineers and AI specialists to your project. We design agentic AI, connect it to your
            software and data, and keep it reliable in production.
          </p>
          <div className="gv-row">
            <Link href="/contact-us" className="gv-btn gv-btn--primary">Get a free IT consultation</Link>
            <Link href="/agentic-ai" className="gv-btn gv-btn--secondary">See our AI services</Link>
          </div>
        </div>
        <div className="gv-scenes" role="group" aria-label="Change the 3D scene">
          {HERO_SCENES.map((scene) => (
            <button
              key={scene.shape}
              type="button"
              aria-pressed={scene.shape === shape}
              onClick={() => {
                chosen.current = true;
                setShape(scene.shape);
              }}
            >
              <strong>{scene.title}</strong>
              <span>{scene.text}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
