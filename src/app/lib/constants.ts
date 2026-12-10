export const HOME_OG_IMAGE_URL = '/images/common/og_image.png';
export const DEFAULT_TITLE = 'Jungmin Ji';
export const DEFAULT_DESCRIPTION =
  '프론트엔드 중심, 필요하면 풀스택까지 다루는 엔지니어 지정민의 포트폴리오입니다!';
export const SITE_URL = 'https://jngmnj.dev';
export const DEFAULT_NAME = '지정민';
export const DEFAULT_PICTURE = '/images/about/img_profile.png';
export const POSTS_PER_PAGE = 5;

// SEO Keywords
export const DEFAULT_KEYWORDS = [
  '프론트엔드',
  'Frontend',
  '풀스택',
  'Full-stack',
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  '웹개발',
  'Web Development',
  '포트폴리오',
  'Portfolio',
  '지정민',
  'Jungmin Ji',
  '개발자',
  'Developer',
  'UI/UX',
  'Tailwind CSS',
  '웹디자인',
  'Web Design',
];

// Robots
export const ROBOTS_CONFIG = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large' as const,
    'max-snippet': -1,
  },
};

// links
export const LINKS = {
  github: 'https://github.com/jngmnj',
  instagram: 'https://instagram.com/jngmnj',
  linkedin: 'https://www.linkedin.com/in/jngmnj',
  github_blog: 'https://jngmnj.github.io/',
  projects: '/projects',
  blog: '/blog',
  contact: '/contact',
  about: '/about',
  home: '/',
  admin: '/admin',
  chatbot: '/chatbot',
  tag: '/blog/tags',
};

// Social Links
export const SOCIAL_LINKS = {
  github: 'https://github.com/jngmnj',
  instagram: 'https://instagram.com/jngmnj',
  linkedin: 'https://www.linkedin.com/in/%EC%A0%95%EB%AF%BC-%EC%A7%80-705288245/',
} as const;

export type SocialIconKey = keyof typeof SOCIAL_LINKS;

// Project Tech Stack Categories
export const TECH_STACK_CATEGORIES = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'styling', label: 'Styling' },
  { value: 'deployment', label: 'Deployment' },
  { value: 'tools', label: 'Tools' },
  { value: 'stateManagement', label: 'State Management' },
  { value: 'backend', label: 'Backend' },
  { value: 'realtime', label: 'Realtime' },
  { value: 'ai', label: 'AI' },
  { value: 'optimization', label: 'Optimization' },
] as const;

// Project Categories
export const PROJECT_CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'Desktop Application',
  'DESIGN',
  '풀스택',
  'Other',
] as const;
