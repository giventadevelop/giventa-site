import { auth, currentUser } from '@clerk/nextjs/server';
import { headers } from 'next/headers';
import localFont from 'next/font/local';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { fetchAdminProfileServer } from '@/app/admin/manage-usage/ApiServerActions';
import { resolveIsTenantAdmin } from '@/lib/resolveTenantAdminStatus';
import { isAdminRole } from '@/lib/utils';
import '@/styles/giventa-site.css';

/** Self-hosted variable font (weight and width axes). SIL Open Font License, see src/fonts. */
const monaSans = localFont({
  src: '../../fonts/mona-sans-latin-wdth.woff2',
  weight: '200 900',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
  variable: '--font-mona-sans',
  display: 'swap',
});

async function resolveSiteTenantAdmin(): Promise<boolean> {
  try {
    const headersList = await headers();
    if (headersList.get('x-clerk-syncing') === 'true') {
      return false;
    }

    const { userId } = await auth();
    if (!userId) return false;

    const profile = await fetchAdminProfileServer(userId);
    if (isAdminRole(profile?.userRole)) {
      return true;
    }

    const user = await currentUser();
    const email = user?.emailAddresses?.[0]?.emailAddress ?? null;
    return resolveIsTenantAdmin(userId, email);
  } catch {
    return false;
  }
}

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isTenantAdmin = await resolveSiteTenantAdmin();

  return (
    <div className={`gv ${monaSans.variable}`}>
      <SiteHeader isTenantAdmin={isTenantAdmin} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
