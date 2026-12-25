export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  tag: string;
  url?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'DeepLearning.AI TensorFlow Developer Professional Certificate',
    issuer: 'DeepLearning.AI · Coursera',
    year: '2020',
    tag: 'Deep Learning & NLP',
    url: 'https://coursera.org/share/f66b306ae8028c97e43a33aaf321cb97',
  },
  {
    title: 'Microsoft Python Development',
    issuer: 'Microsoft',
    year: '2026',
    tag: 'Python',
    url: 'https://coursera.org/share/50ae93540693e328b0c79ef28f384f6e',
  },
  {
    title: "CS50's Introduction to Databases with SQL",
    issuer: 'HarvardX',
    year: '2025',
    tag: 'SQL',
    url: 'https://certificates.cs50.io/acbf645c-8b0e-4c5a-bc85-f6d75a8ec999.pdf?size=letter',
  },
  {
    title: 'Python for Everybody Specialization',
    issuer: 'University of Michigan · Coursera',
    year: '2020',
    tag: 'Specialization',
    url: 'https://coursera.org/share/3e445c656573354ed58ff853d59b4069',
  },
];
