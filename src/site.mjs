// Site-wide content: identity, links, background, and the Home page sections.
// Strings may contain trusted inline HTML (they are written by hand, not user input).

export const site = {
  name: 'Heeguk Son',
  url: 'https://heeguk.github.io',
  role: 'Backend Software Engineer',
  credential: 'M.S. in Computer Sciences at UW–Madison',
  intro:
    'I build and operate large-scale backend systems, with a focus on reliability, high availability, and engineering productivity.',
  description:
    'Heeguk Son, backend software engineer. Large-scale backend systems, high availability, distributed systems, and AI-powered engineering automation.',
  links: [
    { label: 'Email', text: 'heeguk.son@wisc.edu', href: 'mailto:heeguk.son@wisc.edu' },
    { label: 'LinkedIn', text: 'linkedin.com/in/heeguk-son', href: 'https://www.linkedin.com/in/heeguk-son', external: true },
    { label: 'Resume', text: 'Resume (PDF)', href: '/assets/heeguk_son_resume.pdf', download: 'heeguk_son_resume.pdf' },
  ],
};

export const experience = [
  { org: 'NAVER Corporation', role: 'Backend Software Engineer', dates: 'Jan 2022 – Jul 2026' },
  { org: 'Shinhan Bank', role: 'Software Engineer', dates: 'Jan 2020 – Dec 2021' },
];

export const education = [
  { org: 'University of Wisconsin–Madison', role: 'M.S. in Computer Sciences', dates: 'Sep 2026 – May 2028' },
  { org: 'Yonsei University', role: 'B.S. in Computer Science', dates: 'Mar 2014 – Feb 2020' },
];

export const naver = {
  intro: [
    'NAVER is one of South Korea’s largest technology companies, best known for its search engine and e-commerce platform.',
    'I built and operated backend systems for NAVER Shopping’s product detail pages and online storefronts as part of the Store Display Team.',
  ],
  responsibilities: [
    { title: 'Product Detail APIs', text: 'Serving product and seller data at scale.' },
    { title: 'Store Layout APIs', text: 'Supporting customizable storefront layouts and settings.' },
  ],
  scale: { title: 'Scale', value: '100K', unit: 'RPS', label: 'Across all team-owned APIs' },
};

export const stack = [
  { group: 'Application', items: ['Java', 'Spring Boot'] },
  { group: 'Platform', items: ['Kubernetes'] },
  { group: 'Messaging & storage', items: ['Kafka', 'MongoDB', 'Elasticsearch'] },
  { group: 'Caching', items: ['Redis', 'Caffeine'] },
];

export const architecture = {
  diagram: 'architecture.svg',
  label: 'Simplified architecture overview',
};
