import AgentField from '@/components/site/AgentField';
import ContactForm from '@/components/site/ContactForm';
import { SITE_CONTACT } from '@/lib/siteContact';
import { pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata({
  title: 'Contact us',
  description: 'Get a free IT consultation. Tell Giventa about the process, product or system you want to improve.',
  path: '/contact-us',
});

export default function ContactUsPage() {
  return (
    <section className="gv-contact">
      <div className="gv-hero__scene"><AgentField shape="wave" height={1100} /></div>
      <div className="gv-wrap gv-contact__in">
        <div className="gv-stack" style={{ gap: 28 }}>
          <h1 className="gv-display">Get a free IT consultation</h1>
          <p className="gv-lead" style={{ maxWidth: 480 }}>
            Tell us about the process, product or system you want to improve. Our team will respond shortly.
          </p>
          <dl className="gv-address">
            <div><dt>Email</dt><dd><a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={SITE_CONTACT.phoneTel}>{SITE_CONTACT.phone}</a></dd></div>
            <div><dt>Office</dt><dd><a href={SITE_CONTACT.mapLink}>451 W Melrose St, Chicago, IL 60657</a></dd></div>
            <div><dt>Hours</dt><dd>Weekdays 9:00 to 18:00</dd></div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
