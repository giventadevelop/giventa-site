import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AgentField from '@/components/site/AgentField';
import ContactForm from '@/components/site/ContactForm';
import { getServiceBySlug, SERVICE_DETAILS } from '@/lib/serviceDetails';
import { pageMetadata } from '@/lib/siteMetadata';

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SERVICE_DETAILS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return pageMetadata({ title: service.title, description: service.summary, path: `/services/${slug}` });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="gv-hero" style={{ minHeight: 560 }}>
        <div className="gv-hero__scene"><AgentField shape="stack" offset={1.25} height={560} /></div>
        <div className="gv-wrap gv-hero__in">
          <div className="gv-hero__copy">
            <Link href="/services" className="gv-link gv-link--lime">All services</Link>
            <h1 className="gv-display">{service.title}</h1>
            <p className="gv-lead">{service.summary}</p>
          </div>
          <div className="gv-hero__space" />
        </div>
      </section>
      <section className="gv-section gv-section--azure">
        <div className="gv-wrap gv-split gv-split--center">
          <div className="gv-stack">{service.body.map((paragraph) => <p key={paragraph} style={{ fontSize: 22, lineHeight: 1.45 }}>{paragraph}</p>)}</div>
          <div className="gv-note"><strong>What AI adds</strong>{service.ai}</div>
        </div>
      </section>
      <section className="gv-section">
        <div className="gv-wrap gv-split">
          <div className="gv-stack">
            <h2 className="gv-h2">Ask about {service.title}</h2>
            <p className="gv-text gv-measure">Tell us what you want to build or improve. Our team will respond shortly.</p>
          </div>
          <ContactForm inquiryContext={service.title} />
        </div>
      </section>
    </>
  );
}
