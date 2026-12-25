export const STREAMLIT_APP_URL = 'https://kp-personal-assistant.streamlit.app/';
export const RESUME_URL = '/resume.pdf';

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  badge: 'Open to ML, AI & Backend-ML Internships',
  name: 'Kaung Khant Paing',
  subtitle: 'MSc Computer Science Student @ Mahidol University | Software Engineer (2+ YOE)',
  bio: 'Software Engineer with 2+ years of production experience building enterprise ERP systems, hospitality platforms, and Android applications (C#, .NET, Java, SQL), now expanding into Python, Machine Learning, and Natural Language Processing.',
};

export const CONTACT = {
  email: 'kkhantforjob@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaung-khant-paing-dev',
  github: 'https://github.com/kKhantPaing',
  location: 'Bangkok, Thailand',
};
