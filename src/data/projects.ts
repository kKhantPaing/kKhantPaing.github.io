import { STREAMLIT_APP_URL } from './profile';

export interface ProjectItem {
  title: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'HSapp — Myanglish Toxic Text Classifier',
    description:
      'Real-time NLP classification app detecting toxic vs. non-toxic code-mixed Myanglish text.',
    stack: ['Python', 'TensorFlow', 'Streamlit'],
    repoUrl: 'https://github.com/kKhantPaing/HSapp',
  },
  {
    title: 'KP Personal Assistant',
    description:
      'Context-grounded Gemini API chatbot with dynamic GitHub README retrieval, persistent caching, and real-time response streaming.',
    stack: ['Python', 'Gemini API', 'REST APIs', 'Streamlit'],
    repoUrl: 'https://github.com/kKhantPaing/KP-Personal-Assistant',
    liveUrl: STREAMLIT_APP_URL,
  },
  {
    title: 'Practical ML Summer Program (WAI Myanmar)',
    description:
      'Selected among 90/300 applicants; collaborated in Team_TKH on an end-to-end final ML project covering preprocessing, modeling, and containerization.',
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
