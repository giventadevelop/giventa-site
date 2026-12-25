export type ServiceDetail = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  /** What AI adds to this service: one line for lists, one sentence for detail. */
  aiShort: string;
  ai: string;
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    summary: 'Custom web applications built for performance, security and scale.',
    body: [
      'We design and develop modern web platforms using proven frameworks and cloud-ready architectures.',
      'From marketing sites to complex business applications, Giventa helps you launch faster with maintainable code.',
    ],
    aiShort: 'In-app assistants and natural-language search',
    ai: 'Natural-language search, in-app assistants and content tools connected to your own data.',
  },
  {
    slug: 'mobile-development',
    title: 'Mobile Development',
    summary: 'Native and cross-platform mobile apps for iOS and Android.',
    body: [
      'Our mobile team builds reliable apps with intuitive UX and secure backend integration.',
      'We support full lifecycle delivery from discovery through deployment and ongoing updates.',
    ],
    aiShort: 'Voice, camera and on-device intelligence',
    ai: 'Voice input, camera recognition and assistants that complete tasks inside the app.',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    summary: 'User-centered design that improves engagement and conversion.',
    body: [
      'We create wireframes, prototypes and polished interfaces aligned with your brand and user goals.',
      'Design systems and usability testing help ensure every release meets real user needs.',
    ],
    aiShort: 'Interfaces that show what an agent did and why',
    ai: 'Interfaces for working with agents: clear progress, simple approvals and an easy way to undo.',
  },
  {
    slug: 'qa-testing',
    title: 'QA & Testing',
    summary: 'Comprehensive quality assurance across web, mobile and API layers.',
    body: [
      'Giventa provides manual and automated testing to reduce defects before production release.',
      'Regression, performance, and security testing are integrated into your delivery workflow.',
    ],
    aiShort: 'Generated test cases and evaluation of AI output',
    ai: 'Generated test cases, plus evaluation sets that check AI answers before each release.',
  },
  {
    slug: 'it-consultancy',
    title: 'IT Consultancy',
    summary: 'Strategic guidance to modernize systems and optimize IT operations.',
    body: [
      'We assess your current stack, identify risks, and recommend practical modernization paths.',
      'Our consultants work alongside your team to implement changes with minimal disruption.',
    ],
    aiShort: 'AI readiness reviews and a practical roadmap',
    ai: 'A readiness review that shows which workflows suit an agent and which do not.',
  },
  {
    slug: 'dedicated-team',
    title: 'Dedicated Team',
    summary: 'Extended engineering capacity aligned to your roadmap.',
    body: [
      'Scale delivery with a dedicated Giventa team that integrates with your processes and tools.',
      'Flexible engagement models support short-term sprints or long-term product development.',
    ],
    aiShort: 'AI engineers who work inside your team',
    ai: 'AI engineers beside your developers, so the knowledge stays with your team.',
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICE_DETAILS.find((service) => service.slug === slug);
}
