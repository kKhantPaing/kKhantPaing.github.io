export const STREAMLIT_APP_URL = 'https://kp-personal-assistant.streamlit.app/';
export const RESUME_URL = '/resume.pdf';

export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export type TimelineCategory = 'Education' | 'Experience' | 'Volunteering';

export interface TimelineItem {
  organization: string;
  role: string;
  period: string;
  category: TimelineCategory;
  details?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  year: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  badge: 'Open to ML, AI & Backend-ML Internships',
  name: 'Kaung Khant Paing',
  subtitle: 'MSc Computer Science Student @ Mahidol University | Software Engineer (2+ YOE)',
  bio: 'Software Engineer with 2+ years of production experience building enterprise ERP systems, hospitality platforms, and Android apps (C#, .NET, Java, SQL), now expanding into Python, Machine Learning, and Natural Language Processing.',
};

export const PROJECTS: ProjectItem[] = [
  {
    title: 'HSapp — Myanglish Toxic Text Classifier',
    description:
      'Real-time NLP app classifying toxic vs. non-toxic code-mixed Myanglish text.',
    stack: ['Python', 'TensorFlow', 'Streamlit'],
    repoUrl: 'https://github.com/kKhantPaing/HSapp',
  },
  {
    title: 'KP Personal Assistant',
    description:
      'Context-grounded Gemini API chatbot with dynamic GitHub README retrieval, persistent caching, and real-time streaming.',
    stack: ['Python', 'Gemini API', 'REST APIs', 'Streamlit'],
    repoUrl: 'https://github.com/kKhantPaing/KP-Personal-Assistant',
    liveUrl: STREAMLIT_APP_URL,
  },
  {
    title: 'Practical ML Summer Program (WAI Myanmar)',
    description:
      'Selected 90/300 applicants; collaborated in Team_TKH on an end-to-end ML final project covering preprocessing, modeling, and containerization.',
    stack: ['Python', 'TensorFlow', 'Scikit-learn', 'Docker'],
    repoUrl: 'https://github.com/ML-Summer-School-by-WAI/Practical-ML-by-WAI',
  },
  {
    title: 'BDMS_CSharp (Contributor)',
    description:
      'Multi-layer enterprise backend API (Api, Domain, Database, Shared) with Dockerized SQL Server, SQL migrations, RBAC, and integration tests.',
    stack: ['C#', '.NET', 'T-SQL', 'Docker'],
    repoUrl: 'https://github.com/one-project-one-month/BDMS_CSharp',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    organization: 'Mahidol University',
    role: 'MSc in Computer Science',
    period: 'Aug 2026 – Expected 2028',
    category: 'Education',
  },
  {
    organization: 'University of Greenwich',
    role: 'BSc (Hons) in Computing',
    period: 'Aug 2024 – Jul 2025',
    category: 'Education',
  },
  {
    organization: 'Galaxy Software Co., Ltd.',
    role: 'Programmer',
    period: 'Mar 2023 – Jun 2024',
    category: 'Experience',
    details:
      'Java Android housekeeping tablet app, electronic door lock & elevator integrations with HotelPro PMS, internal system integrations.',
  },
  {
    organization: 'Galaxy Software Co., Ltd.',
    role: 'Junior Programmer',
    period: 'Mar 2022 – Mar 2023',
    category: 'Experience',
    details:
      'Inventory management & Enterprise iStock ERP (C#, MS SQL Server, PostgreSQL), HR schema/UI design, HotelPro PMS, RDLC & Crystal Reports.',
  },
  {
    organization: 'Thate Pan Hub (Volunteering)',
    role: 'Curriculum Developer, AI Team',
    period: 'Dec 2021 – Dec 2022',
    category: 'Volunteering',
    details: 'Co-developed AI, ML, and ethics curriculum for students aged 10–16.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['Python', 'C#', 'Java', 'SQL'],
  },
  {
    category: 'ML & AI',
    skills: [
      'TensorFlow',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Google Gemini API',
      'Streamlit',
    ],
  },
  {
    category: 'Backend & Databases',
    skills: [
      '.NET Core / Framework',
      'Android (Java)',
      'REST APIs',
      'PostgreSQL',
      'MS SQL Server',
    ],
  },
  {
    category: 'Tools',
    skills: ['Git', 'Docker', 'Visual Studio', 'Android Studio', 'SSMS'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microsoft Python Development',
    year: '2026',
  },
  {
    title: "HarvardX CS50's Introduction to Databases with SQL",
    year: '2025',
  },
];

export const CONTACT = {
  email: 'kkhantforjob@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaung-khant-paing-dev',
  github: 'https://github.com/kKhantPaing',
  location: 'Bangkok, Thailand',
};
