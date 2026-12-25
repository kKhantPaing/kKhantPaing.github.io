export type TimelineCategory = 'Education' | 'Experience' | 'Volunteering';

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  category: TimelineCategory;
  highlights?: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: 'Mahidol University',
    role: 'MSc in Computer Science',
    period: 'Aug 2026 – Expected 2028',
    category: 'Education',
    highlights: [
      'Focus on Machine Learning, Data Mining, and Natural Language Processing.',
    ],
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
    period: 'Mar 2023 – Jun 2024 · Yangon, Myanmar',
    category: 'Experience',
    highlights: [
      'Built features for a Java-based Android housekeeping tablet application.',
      'Integrated electronic door locks and elevator systems with HotelPro PMS.',
      'Supported internal software integrations, debugging, and production testing.',
    ],
  },
  {
    organization: 'Galaxy Software Co., Ltd.',
    role: 'Junior Programmer',
    period: 'Mar 2022 – Mar 2023 · Yangon, Myanmar',
    category: 'Experience',
    highlights: [
      'Developed inventory management and Enterprise iStock ERP modules using C#, MS SQL Server, and PostgreSQL.',
      'Assisted with UI and database schema design for HR modules; built HotelPro PMS features and RDLC/Crystal Reports.',
    ],
  },
  {
    organization: 'Thate Pan Hub (Volunteering)',
    role: 'Curriculum Developer, AI Team',
    period: 'Dec 2021 – Dec 2022',
    category: 'Volunteering',
    highlights: [
      'Co-developed AI, machine learning, data analysis, and ethics curriculum for students aged 10–16.',
    ],
  },
];
