/** Copy for the public Giventa pages. Service detail copy lives in src/lib/serviceDetails.ts. */

export const PLATFORM_URL = 'https://www.adwiiseagent.ai';

export const HERO_SCENES = [
  { shape: 'wave', title: 'Your data', text: 'Requests, documents and events as they arrive' },
  { shape: 'loop', title: 'The agent loop', text: 'Plan, act, check, and repeat until done' },
  { shape: 'stack', title: 'Your systems', text: 'ERP, CRM, databases and APIs, connected' },
  { shape: 'globe', title: 'In production', text: 'Deployed, monitored and supported' },
] as const;

export const AGENT_FLOWS = [
  {
    name: 'Customer support',
    request: '“My order arrived damaged. Can you send a replacement before Friday?”',
    tools: ['Help desk', 'Order system', 'Inventory API', 'Email'],
    steps: [
      ['Understands the request', 'Reads the message and finds the order and customer history.'],
      ['Plans the steps', 'Check policy, check stock, choose a carrier that meets the date.'],
      ['Uses your systems', 'Reserves the item and prepares the shipment through your APIs.'],
      ['Asks a person', 'Your support lead approves the replacement in one click.'],
      ['Closes the loop', 'Sends the reply, updates the ticket and logs every action.'],
    ],
  },
  {
    name: 'Invoice processing',
    request: 'A supplier emails a 14-line PDF invoice against an open purchase order.',
    tools: ['Mailbox', 'Document AI', 'ERP', 'Approvals'],
    steps: [
      ['Reads the document', 'Extracts supplier, lines, tax and totals from the PDF.'],
      ['Plans the match', 'Finds the purchase order and the goods receipt.'],
      ['Uses your systems', 'Compares each line in the ERP and drafts the posting.'],
      ['Asks a person', 'Finance reviews only the lines that do not match.'],
      ['Closes the loop', 'Posts the invoice, files the PDF and records the audit trail.'],
    ],
  },
  {
    name: 'Sales follow-up',
    request: 'A prospect fills in your web form and asks for pricing on a custom build.',
    tools: ['CRM', 'Calendar', 'Proposal library', 'Email'],
    steps: [
      ['Understands the lead', 'Matches the company and checks for past conversations.'],
      ['Plans the reply', 'Picks relevant past work and the questions still open.'],
      ['Uses your systems', 'Creates the CRM record and drafts an email with meeting times.'],
      ['Asks a person', 'The account owner edits or approves the draft.'],
      ['Closes the loop', 'Sends it, books the call and sets the next reminder.'],
    ],
  },
  {
    name: 'IT operations',
    request: 'Monitoring reports that response times on the customer portal have doubled.',
    tools: ['Monitoring', 'Logs', 'CI/CD', 'On-call chat'],
    steps: [
      ['Understands the alert', 'Groups related alerts and checks what changed recently.'],
      ['Plans the diagnosis', 'Lists likely causes and the evidence each one needs.'],
      ['Uses your systems', 'Queries logs and links the slowdown to a specific release.'],
      ['Asks a person', 'The on-call engineer approves the rollback.'],
      ['Closes the loop', 'Rolls back, confirms recovery and drafts the incident report.'],
    ],
  },
] as const;

export const TECHNOLOGY = [
  ['AI and data', 'Agentic frameworks, LLM workflows, data analytics'],
  ['Applications', 'Next.js, Java, Spring Boot, enterprise integration'],
  ['Cloud', 'Cloud migration, CI/CD pipelines, DevOps'],
  ['Platforms', 'Web, Android, iOS, IoT, wearables, TV'],
] as const;

export const INSIGHTS = [
  ['Agentic Frameworks for Modern Enterprise Apps', 'How leading teams use agentic AI frameworks to automate workflows and ship smarter software faster.'],
  ['AI Automation Strategies for Business Growth', 'Practical approaches to integrating AI automation across sales, support and internal operations.'],
  ['Building Reliable LLM Pipelines for Production', 'Key patterns for deploying LLM-powered features with monitoring, guardrails and measurable ROI.'],
] as const;

export const AI_OFFERS = [
  { id: 'agentic-frameworks', name: 'Agentic frameworks', text: 'Agents that plan, use tools and work through multi-step tasks. We design the roles, the hand-offs between agents and the points where a person decides.', items: ['Single and multi-agent workflows', 'Tool access through your existing APIs', 'Approval steps and full action logs'] },
  { id: 'llm-integration', name: 'LLM integration', text: 'Language models connected to the products you already run, from a Next.js front end to a Java and Spring Boot back end.', items: ['Assistants, summaries and natural-language search', 'Model choice based on quality, cost and privacy', 'A design that lets you change models later'] },
  { id: 'ai-automation', name: 'AI automation', text: 'Practical automation across sales, support and internal operations, where people now copy, check and re-key information.', items: ['Email, form and document processing', 'CRM, ERP and help desk updates', 'Exceptions sent to the right person'] },
  { id: 'knowledge-assistants', name: 'Knowledge assistants', text: 'Answers grounded in your own documents and databases, so staff and customers get a sourced reply instead of a guess.', items: ['Search across files, wikis and databases', 'A link to the source in each answer', 'Existing access rights respected'] },
  { id: 'llm-operations', name: 'LLM operations', text: 'The patterns that keep LLM features reliable in production: monitoring, guardrails and measurable ROI.', items: ['Test sets that run before each release', 'Input and output guardrails', 'Dashboards for quality, speed and cost'] },
  { id: 'ai-readiness', name: 'AI readiness and strategy', text: 'A clear view of where AI will help, what your data and systems can support today, and what to do first.', items: ['Workflow and data review', 'Risk, privacy and security assessment', 'A prioritized roadmap with a first pilot'] },
] as const;

export const AI_LAYERS = [
  ['Experience', 'Where people meet the agent: web app, mobile app, chat or email'],
  ['Orchestration', 'Planning, memory, hand-offs and human approval'],
  ['Model', 'The language model that reasons and writes'],
  ['Tools and data', 'Your APIs, databases, documents and business systems'],
  ['Guardrails and monitoring', 'Permissions, tests, logs, cost limits and alerts'],
] as const;

export const AI_STAGES = [
  ['Assess', 'We review your workflows, data and systems, then agree which task to automate and how success is measured.'],
  ['Pilot', 'We build one agent for one workflow and test it on real cases with the people who do the work.'],
  ['Integrate', 'We connect it to your live systems with access controls, approvals and audit logs.'],
  ['Operate', 'We monitor quality and cost, improve the agent from feedback, and extend it to the next workflow.'],
] as const;

export const AI_FAQS = [
  ['Do we need to replace our current systems?', 'Usually not. We wrap existing applications and databases as tools the agent can call, including older Java systems.'],
  ['What stops an agent from making a costly mistake?', 'It only receives the permissions it needs, actions you mark as sensitive wait for a person, and every step is logged so it can be reviewed.'],
  ['Which AI model do you use?', 'The one that suits the task, your budget and your privacy rules. We compare options on your own examples before choosing.'],
  ['Can your team support it after launch?', 'Yes. We can run it for you, train your team to run it, or provide a dedicated team that works alongside yours.'],
] as const;

export const MANAGED_IT = [
  { name: 'Managed IT services', text: 'Day-to-day care of your systems, with agents watching for early warnings.', icon: 'M6 8h32v22H6zM16 38h12M22 30v8M13 20h5l3-6 4 10 3-4h3' },
  { name: 'Cloud services', text: 'Cloud migration, CI/CD pipelines and reliable DevOps practices.', icon: 'M13 34a8 8 0 0 1-1-16 11 11 0 0 1 21-1 8.500 8.500 0 0 1-1 17zM22 38V24M17 28l5-5 5 5' },
  { name: 'IT support and helpdesk', text: 'Agents handle routine tickets. Engineers take the ones that need judgment.', icon: 'M8 24v-2a14 14 0 0 1 28 0v2M8 24h6v10H8zM30 24h6v10h-6zM33 34c0 4-4 5-8 5' },
  { name: 'Cyber security', text: 'Security reviews, testing and hardening for software, cloud and AI systems.', icon: 'M22 5l14 5v11c0 9-6 15-14 18C14 36 8 30 8 21V10zM16 21l5 5 8-9' },
] as const;

export const STRENGTHS = [
  ['Expert talent pool', 'Engineers, designers, consultants and AI specialists under one roof'],
  ['Room to scale', 'Enough engineers to staff a quick pilot or a long-running program'],
  ['Seasoned delivery', 'Experienced teams who have taken many projects from idea to launch'],
  ['Lasting partnerships', 'Clients of every size who come back for the next project'],
] as const;

export const PRACTICES = [
  { name: 'AI technology', title: 'AI technology and automation services', text: 'We help businesses integrate agentic frameworks, LLM workflows and intelligent automation into their products and operations.', href: '/agentic-ai', link: 'Explore agentic AI' },
  { name: 'Next.js', title: 'Next.js application development', text: 'We help businesses deliver modern web platforms with Next.js, server components and cloud-ready architectures, ready for in-app AI features.', href: '/services/web-development', link: 'See web development' },
  { name: 'Java', title: 'Java enterprise development', text: 'We help businesses build secure, scalable backend systems with Java, Spring Boot and enterprise integration patterns, and open them safely to AI agents.', href: '/services', link: 'See our services' },
  { name: 'Cloud and DevOps', title: 'Cloud and DevOps engineering', text: 'We help businesses modernize infrastructure with cloud migration, CI/CD pipelines and reliable DevOps practices, including the pipelines that ship and test AI features.', href: '/services#managed-it', link: 'See managed IT' },
] as const;

export const VALUES = [
  ['End-to-end solutions and services', 'From discovery through deployment, we deliver complete IT solutions tailored to your business goals and timeline.'],
  ['Ahead of the curve, so your IT is future-proof', 'We help you adopt AI, modern platforms, cloud services and security practices that keep your infrastructure resilient.'],
  ['Certainty in every project', 'Structured delivery, transparent milestones and quality gates keep every project on time and on budget.'],
] as const;

export const CONTACT_TOPICS = [
  ['AI agents', 'Which task would you hand to an agent, and which systems does it touch?'],
  ['LLM integration', 'Which product should use a language model, and what should it do?'],
  ['Automation', 'Which steps does your team repeat every day?'],
  ['Web or mobile app', 'What are you building, and who will use it?'],
  ['Cloud and IT support', 'What do you run today, and what is slowing you down?'],
  ['Something else', 'How can we help?'],
] as const;
