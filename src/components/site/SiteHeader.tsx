'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useHeaderAuth } from '@/components/header/useHeaderAuth';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/agentic-ai', label: 'Agentic AI' },
  { href: '/services', label: 'Services' },
  { href: '/about-us', label: 'About' },
  { href: '/contact-us', label: 'Contact' },
];

const hasClerk = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || process.env.AMPLIFY_NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
);

function SignedOut() {
  // Same return address as the previous header: back to this site's /admin after sign-in.
  const [query, setQuery] = useState('');
  useEffect(() => setQuery(`?redirect_url=${encodeURIComponent(`${window.location.origin}/admin`)}`), []);
  return (
    <>
      <Link href={`/sign-in${query}`} className="gv-auth__link">Sign in</Link>
      <Link href={`/sign-up${query}`} className="gv-auth__box">Sign up</Link>
    </>
  );
}

function ClerkAuth({ isTenantAdmin }: { isTenantAdmin?: boolean }) {
  const { userId, isLoaded, isAdmin, isSigningOut, handleSignOut } = useHeaderAuth({ isTenantAdmin, logPrefix: '[SiteHeader]' });
  if (!isLoaded || !userId) return <SignedOut />;
  return (
    <>
      {isAdmin && <Link href="/admin" className="gv-auth__link">Admin</Link>}
      <Link href="/profile" className="gv-auth__link">Profile</Link>
      <button type="button" className="gv-auth__box" onClick={handleSignOut} disabled={isSigningOut}>
        {isSigningOut ? 'Signing out…' : 'Sign out'}
      </button>
    </>
  );
}

export default function SiteHeader({ isTenantAdmin }: { isTenantAdmin?: boolean }) {
  const pathname = usePathname() ?? '/';
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="gv-header">
      <div className="gv-wrap gv-header__in">
        <Link href="/" className="gv-header__logo" aria-label="Giventa home">
          <img src="/images/logos/svgs/giventa-logo.svg" alt="Giventa" width={170} height={44} />
        </Link>
        <nav className="gv-nav" aria-label="Main">
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isCurrent(href) ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="gv-auth">
          {hasClerk ? <ClerkAuth isTenantAdmin={isTenantAdmin} /> : <SignedOut />}
          <Link href="/contact-us" className="gv-btn gv-btn--primary gv-btn--sm">Free consultation</Link>
        </div>
      </div>
    </header>
  );
}
