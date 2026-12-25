export interface SkillGroup {
  category: string;
  skills: string[];
}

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
      '.NET Core / .NET Framework',
      'Android (Java)',
      'REST APIs',
      'PostgreSQL',
      'MS SQL Server',
    ],
  },
  {
    category: 'Tools & DevOps',
    skills: ['Git', 'Docker', 'Visual Studio', 'Android Studio', 'SSMS'],
  },
];
