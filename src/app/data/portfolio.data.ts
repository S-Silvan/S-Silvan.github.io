export type SkillCategory = 'AI Engineering' | 'Backend & Java' | 'Frontend & Angular' | 'Cloud & DevOps';
export type CertificationCategory = 'AI & Agents' | 'Backend & Cloud' | 'Foundations & Leadership';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: number;
  highlight?: boolean;
}

export interface AiCapability {
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issued: string;
  category: CertificationCategory;
  credentialId?: string;
}

export interface ProjectItem {
  title: string;
  role: string;
  category: 'Enterprise & AI' | 'Full-Stack' | 'Web & Creative';
  description: string;
  image?: string;
  tech: string[];
  featured?: boolean;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'linkedin' | 'github' | 'twitter' | 'instagram';
  handle: string;
}

export const PROFILE = {
  name: 'Silvan S',
  title: 'Senior Software Engineer',
  company: 'NielsenIQ (NIQ)',
  headline: 'Senior Software Engineer at NielsenIQ (NIQ) & AI Engineer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'silvan8124@gmail.com',
  education: 'MBA in Business Data Analytics · B.E. Computer Science',
  avatar: 'images/profile_picture.jpeg',
  banner: 'images/into_background.jpg',
  rotatingRoles: [
    'Senior Software Engineer @ NielsenIQ (NIQ)',
    'AI Agent & RAG Systems Engineer',
    'Java, Spring Boot & Kafka Architect',
    'Angular & TypeScript Specialist'
  ],
  bioShort:
    'Senior Software Engineer at NielsenIQ (NIQ) with 5+ years of enterprise full-stack experience across Java, Spring Boot, Angular, Apache Kafka, and MuleSoft—paired with specialized AI Engineering expertise in RAG, Strands Agents, and multi-agent context engineering.',
  bioExtended: [
    'I am Silvan S, a Senior Software Engineer at NielsenIQ (NIQ) based in Chennai. Over 5+ years in enterprise software engineering—spanning NielsenIQ, Infosys, and Salesqueen Software Solutions—I have architected and delivered scalable platforms centered on real-time data synchronization, critical system migrations, and user-centric web experiences.',
    'My core engineering stack combines Java, Spring Boot, Spring Security, Apache Kafka, MuleSoft, and Salesforce integrations with modern Angular and TypeScript front-ends. Holding an MBA in Business Data Analytics from the University of Madras alongside my B.E. in Computer Science, I bridge technical architecture with measurable business and data outcomes.',
    'In 2026, I expanded deeply into applied AI Engineering—earning credentials in IBM RAG and Agentic AI, AWS Building AI Agent Harnesses with Strands Agents, Context Engineering for Multi-Agent Systems, and Google AI Essentials—to design production-ready AI agents and intelligent enterprise workflows.'
  ]
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/silvan2298',
    icon: 'linkedin',
    handle: 'in/silvan2298'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/S-Silvan/',
    icon: 'github',
    handle: '@S-Silvan'
  },
  {
    name: 'X / Twitter',
    url: 'https://twitter.com/SilvanS73398489',
    icon: 'twitter',
    handle: '@SilvanS73398489'
  },
  {
    name: 'Instagram',
    url: 'http://instagram.com/_silvan_s_',
    icon: 'instagram',
    handle: '@_silvan_s_'
  }
];

export const AI_CAPABILITIES: AiCapability[] = [
  {
    title: 'Multi-Agent Systems & Strands Agents',
    description:
      'Building resilient AI agent harnesses using AWS Strands Agents and context engineering—with deterministic tool orchestration, memory management, and evaluation guardrails.',
    tags: ['Strands Agents', 'Multi-Agent Systems', 'Context Engineering', 'Tool Calling'],
    icon: 'sparkles'
  },
  {
    title: 'RAG & Agentic AI Pipelines',
    description:
      'Designing Retrieval-Augmented Generation (RAG) architectures with hybrid semantic retrieval, embeddings, and vector stores for grounded enterprise intelligence.',
    tags: ['IBM RAG & Agentic AI', 'Vector DBs', 'Embeddings', 'Semantic Search'],
    icon: 'database'
  },
  {
    title: 'AI-Native Enterprise Integration',
    description:
      'Connecting Python/FastAPI inference services, Kafka event streams, and Spring Boot microservices to responsive Angular interfaces and business analytics.',
    tags: ['Python', 'Spring Boot', 'Apache Kafka', 'Business Data Analytics'],
    icon: 'cpu'
  }
];

export const SKILLS: SkillItem[] = [
  // AI Engineering
  { name: 'RAG & Agentic AI Architectures', category: 'AI Engineering', level: 90, highlight: true },
  { name: 'AI Agent Harnesses (AWS Strands Agents)', category: 'AI Engineering', level: 88, highlight: true },
  { name: 'Context Engineering for Multi-Agent Systems', category: 'AI Engineering', level: 88, highlight: true },
  { name: 'Prompt Engineering & LLM Integration', category: 'AI Engineering', level: 90 },
  { name: 'Python & Business Data Analytics', category: 'AI Engineering', level: 85 },

  // Backend & Java
  { name: 'Java SE 8+ & Spring Boot', category: 'Backend & Java', level: 94, highlight: true },
  { name: 'Spring Security, REST & Data JPA', category: 'Backend & Java', level: 92, highlight: true },
  { name: 'Apache Kafka & Real-Time Data Sync', category: 'Backend & Java', level: 88 },
  { name: 'MuleSoft & Salesforce Integrations', category: 'Backend & Java', level: 86 },
  { name: 'Hibernate & MySQL', category: 'Backend & Java', level: 88 },

  // Frontend & Angular
  { name: 'Angular (Standalone & Signals)', category: 'Frontend & Angular', level: 92, highlight: true },
  { name: 'TypeScript (OOP) & RxJS', category: 'Frontend & Angular', level: 90 },
  { name: 'HTML5, CSS3, SCSS & Bootstrap', category: 'Frontend & Angular', level: 92 },
  { name: 'JavaScript (ES6+)', category: 'Frontend & Angular', level: 90 },

  // Cloud & DevOps
  { name: 'AWS & Cloud-Native Services', category: 'Cloud & DevOps', level: 84 },
  { name: 'GitHub Actions & CI/CD', category: 'Cloud & DevOps', level: 86 },
  { name: 'Docker & Containerization', category: 'Cloud & DevOps', level: 84 },
  { name: 'Git, Maven & Agile Delivery', category: 'Cloud & DevOps', level: 92 },
  { name: 'JUnit, Jasmine & Karma', category: 'Cloud & DevOps', level: 85 }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Senior Software Engineer',
    company: 'NielsenIQ (NIQ)',
    period: 'Jul 2026 – Present',
    location: 'Chennai, Tamil Nadu, India · Hybrid',
    current: true,
    summary:
      'Promoted to Senior Software Engineer (part of nearly 3 years at NIQ), leading full-stack architecture and applied AI engineering initiatives.',
    highlights: [
      'Architect scalable full-stack features across Java/Spring Boot microservices and modern Angular applications.',
      'Drive applied AI Engineering solutions—applying RAG, agentic workflows, and context engineering to enterprise data platforms.',
      'Mentor engineers, enforce code quality and testing standards, and partner across agile teams to deliver high-impact releases.'
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'AI Agents', 'RAG', 'AWS']
  },
  {
    role: 'Software Engineer',
    company: 'NielsenIQ (NIQ)',
    period: 'Feb 2024 – Jul 2026',
    location: 'Chennai, Tamil Nadu, India · Hybrid',
    summary:
      'Engineered resilient enterprise software and data-driven web applications for global retail intelligence.',
    highlights: [
      'Built and maintained high-reliability backend services and responsive Angular interfaces in an agile hybrid environment.',
      'Focused on data quality assurance, real-time synchronization, and scalable API design.'
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'REST APIs', 'GitHub Actions']
  },
  {
    role: 'Digital Specialist Engineer',
    company: 'Infosys',
    period: 'Nov 2021 – Jan 2024',
    location: 'Bengaluru, Karnataka, India · Hybrid',
    summary:
      'Played a pivotal role in critical enterprise migration projects, orchestrating seamless data transfer and real-time synchronization.',
    highlights: [
      'Delivered end-to-end migration and integration workflows using Java, Spring Boot, MuleSoft, and Salesforce.',
      'Implemented secure REST APIs, Spring Data JPA persistence, and event-driven messaging with Apache Kafka.',
      'Collaborated in agile sprints, stand-ups, and retrospectives to maintain high data quality and delivery velocity.'
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Apache Kafka', 'MuleSoft', 'Salesforce', 'JavaScript']
  },
  {
    role: 'Back-end Developer',
    company: 'Salesqueen Software Solutions',
    period: 'Nov 2020 – Apr 2021',
    location: 'Madhavaram, Tamil Nadu, India',
    summary:
      'Developed server-side application logic and database architectures for web and retail platforms.',
    highlights: [
      'Engineered back-end services and relational schemas using JavaScript and MySQL.',
      'Contributed to sports-related retail platforms and dynamic web applications.'
    ],
    stack: ['JavaScript', 'MySQL', 'Backend APIs', 'HTML5', 'CSS3']
  },
  {
    role: 'Front-End Development Intern',
    company: 'LETFIX Technologies',
    period: 'May 2020 – Jul 2020',
    location: 'Chennai, India',
    summary:
      'Built responsive front-end interfaces and modernized the company web presence.',
    highlights: [
      'Crafted mobile-friendly UI layouts and interactive web pages using HTML5, CSS3, Bootstrap, and JavaScript.'
    ],
    stack: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript']
  },
  {
    role: 'Software Engineering Intern',
    company: 'Schneider Electric',
    period: 'Jun 2019 – Jul 2019',
    location: 'India',
    summary:
      'Developed a Project Timeline Tracking application to streamline internal project visibility and milestone monitoring.',
    highlights: [
      'Designed and implemented the Project Timeline Tracking web application from requirements to deployment.'
    ],
    stack: ['Web Technologies', 'JavaScript', 'UI Development']
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Business Administration (MBA), Business Data Analytics',
    institution: 'University of Madras',
    period: 'Jun 2023 – May 2025',
    focus: 'Combining statistical modeling, business intelligence, and enterprise data analytics with software architecture.'
  },
  {
    degree: 'Bachelor of Engineering (B.E.), Computer Science',
    institution: 'Loyola Institute of Technology, Chennai',
    period: '2016 – 2020',
    focus: 'Core computer science foundations, algorithms, software engineering, and Python-based autonomous systems.'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Google AI Essentials',
    issuer: 'Google',
    issued: 'Dec 2026',
    category: 'AI & Agents',
    credentialId: 'X2J0LS5FET3X'
  },
  {
    name: 'IBM RAG and Agentic AI',
    issuer: 'IBM',
    issued: 'Nov 2026',
    category: 'AI & Agents',
    credentialId: 'QDFQGH883B43'
  },
  {
    name: 'Building AI Agent Harnesses with Strands Agents',
    issuer: 'Amazon Web Services (AWS)',
    issued: 'Sep 2026',
    category: 'AI & Agents',
    credentialId: 'GJ4CBTICDPOG'
  },
  {
    name: 'Context Engineering for Multi-Agent Systems',
    issuer: 'Packt',
    issued: 'Sep 2026',
    category: 'AI & Agents',
    credentialId: 'NVOY0NL8ZQY7'
  },
  {
    name: 'Communication Skills for Engineers Specialization',
    issuer: 'Rice University',
    issued: 'Nov 2026',
    category: 'Foundations & Leadership',
    credentialId: 'UG0IPORY4PJW'
  },
  {
    name: 'Mathematical Foundations for Computing',
    issuer: 'University of London',
    issued: 'Jul 2026',
    category: 'Foundations & Leadership',
    credentialId: 'WL2K3GX76U4Z'
  },
  {
    name: 'TypeScript: Object-Oriented Programming',
    issuer: 'LinkedIn',
    issued: 'Dec 2024',
    category: 'Backend & Cloud'
  },
  {
    name: 'Learning GitHub Actions',
    issuer: 'LinkedIn',
    issued: 'Jul 2024',
    category: 'Backend & Cloud'
  },
  {
    name: 'Spring Security',
    issuer: 'Infosys',
    issued: 'Nov 2023',
    category: 'Backend & Cloud',
    credentialId: 'P86J42QKS9'
  },
  {
    name: 'Java SE 8',
    issuer: 'Infosys',
    issued: 'Oct 2023',
    category: 'Backend & Cloud',
    credentialId: 'PP35MDF07S'
  },
  {
    name: 'Spring Data JPA with Boot',
    issuer: 'Infosys',
    issued: 'Jun 2023',
    category: 'Backend & Cloud',
    credentialId: 'FDZIAWDR0J'
  },
  {
    name: 'Introduction to Apache Kafka',
    issuer: 'Infosys',
    issued: 'Apr 2023',
    category: 'Backend & Cloud',
    credentialId: 'GQTX39VA8R'
  },
  {
    name: 'Spring REST',
    issuer: 'Infosys',
    issued: 'Nov 2022',
    category: 'Backend & Cloud',
    credentialId: 'CDPU02WBQ7'
  },
  {
    name: 'Full Stack Development',
    issuer: 'Revature',
    issued: 'Oct 2021',
    category: 'Backend & Cloud'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Multi-Agent RAG & Strands Harness',
    role: 'AI Engineer & Architect',
    category: 'Enterprise & AI',
    description:
      'Production-oriented agentic AI architecture combining AWS Strands Agents, context engineering, and hybrid RAG pipelines for grounded enterprise workflows.',
    tech: ['Strands Agents', 'RAG', 'Multi-Agent Systems', 'Python', 'LLMs'],
    featured: true
  },
  {
    title: 'Enterprise Data Migration & Sync Suite',
    role: 'Digital Specialist Engineer',
    category: 'Enterprise & AI',
    description:
      'Mission-critical migration and real-time data synchronization pipelines orchestrating Salesforce, MuleSoft, Spring Boot, and Apache Kafka.',
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'MuleSoft', 'Salesforce'],
    featured: false
  },
  {
    title: 'Real Sports Retail Platform',
    role: 'Back-End Developer',
    category: 'Full-Stack',
    description:
      'Sports-focused retail platform powered by structured relational schemas, RESTful APIs, and responsive storefront workflows.',
    image: 'images/real-sports.png',
    tech: ['JavaScript', 'MySQL', 'Java', 'Spring Boot', 'REST API'],
    featured: true
  },
  {
    title: 'Project Timeline Tracking App',
    role: 'Software Engineering Intern',
    category: 'Full-Stack',
    description:
      'Timeline tracking application built at Schneider Electric to monitor engineering milestones and project schedules.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Web UI'],
    featured: false
  },
  {
    title: 'Letfix Technologies Website',
    role: 'Front-End Developer',
    category: 'Web & Creative',
    description:
      'Modern, mobile-first corporate web application crafted for Letfix Technologies with clean layout architecture and interactive sections.',
    image: 'images/letfix_technologies_website.jpg',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    featured: true
  },
  {
    title: 'Autonomous Wheelchair (Capstone)',
    role: 'Python & Systems Developer',
    category: 'Enterprise & AI',
    description:
      'B.E. Computer Science capstone project built in Python to enable autonomous navigation and intelligent assistive mobility.',
    tech: ['Python', 'Automation', 'Embedded Control'],
    featured: false
  },
  {
    title: 'Imposter',
    role: '3D Artist',
    category: 'Web & Creative',
    description:
      '3D character and environment modeling showcase created for an indie game concept.',
    image: 'images/game.png',
    tech: ['3D Modeling', 'Game Assets', 'Visual Design'],
    featured: false
  }
];
