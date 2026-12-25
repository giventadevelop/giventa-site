'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowIcon } from './icons';
import { PRACTICES } from './content';

export default function PracticeTabs() {
  const [active, setActive] = useState(0);
  const practice = PRACTICES[active];

  return (
    <div className="gv-split gv-gap-top">
      <div className="gv-tabs" role="group" aria-label="Practice areas">
        {PRACTICES.map((item, i) => (
          <button key={item.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <span>{item.name}</span>
            <ArrowIcon />
          </button>
        ))}
      </div>
      <div className="gv-card gv-card--feature gv-tabpanel" aria-live="polite">
        <div className="gv-stack">
          <h3 className="gv-h3">{practice.title}</h3>
          <p className="gv-text">{practice.text}</p>
        </div>
        <Link href={practice.href} className="gv-link gv-link--lime">{practice.link}</Link>
      </div>
    </div>
  );
}
