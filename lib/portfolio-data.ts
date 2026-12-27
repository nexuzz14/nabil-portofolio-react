import { supabase } from '@/lib/supabase'

export const DEFAULT_CV_PATH = '/cv/CV_MNabilCahyaF_ATS_Dec2026.pdf'

export interface PortfolioProfile {
  name?: string
  role: string
  bio: string
  full_bio: string
  avatar_url?: string
  resume_url?: string
  email: string
  phone: string
  github_url: string
  linkedin_url: string
  instagram_url: string
}

export interface PortfolioExperience {
  id: string
  title: string
  company: string
  period: string
  location: string
  status: string
  skills: string[]
  achievements: string[]
  is_featured?: boolean
}

export interface PortfolioProject {
  id: string
  title: string
  description: string
  image: string | string[]
  technologies: string[]
  live_url: string
  github_url: string
  badge: string
}

export interface PortfolioSkill {
  id: string
  name: string
  category: string
  display_order?: number
}

export interface PortfolioCertificate {
  id: string
  title: string
  issuer: string
  date: string
  link: string
  image: string
}

export interface PortfolioEducation {
  id: string
  institution: string
  degree: string
  period: string
  location: string
  status: string
  coursework: string[]
  achievements: string[]
  avg?: string
  gpa?: string
  is_featured?: boolean
}

export const defaultProfile: PortfolioProfile = {
  name: 'Muhammad Nabil Cahya Firdaus',
  role: '*Full Stack Developer* & Backend Architect',
  bio: 'Full Stack Developer & Informatics Engineering undergraduate at UNNES building end-to-end web applications, REST APIs, and marketplace integrations with Laravel, Node.js/NestJS, TypeScript, React, and Next.js.',
  full_bio:
    'Full Stack Developer and undergraduate Informatics Engineering student at Universitas Negeri Semarang (UNNES) with hands-on experience building end-to-end web applications, REST APIs, and marketplace integrations using Laravel, Node.js/NestJS, TypeScript, React, and Next.js.\n\nCurrently working remotely as a Web Developer Intern at CV DBKLIK Indonesia, certified as a BNSP Junior Programmer, and Semifinalist at STACK GDGoC ITB Hackathon 2026. Experienced in responsive UI development, HMAC-SHA256 API signing, relational databases (MySQL, PostgreSQL, SQLite, Supabase), background queues (Laravel Horizon), and automated testing (PHPUnit, Playwright, pgTAP, Vitest).',
  avatar_url: '',
  resume_url: DEFAULT_CV_PATH,
  email: 'mnabilcf14@gmail.com',
  phone: '+6285803067018',
  github_url: 'https://github.com/nexuzz14',
  linkedin_url: 'https://linkedin.com/in/mnabilcf/',
  instagram_url: 'https://www.instagram.com/ptrcsnn/',
}

export const defaultExperiences: PortfolioExperience[] = [
  {
    id: '1',
    title: 'Web Developer Intern',
    company: 'CV DBKLIK Indonesia',
    period: 'Mar 2026 - Present',
    location: 'Remote',
    status: 'Active',
    skills: [
      'Laravel',
      'PHP',
      'Shopee & TikTok Shop API',
      'HMAC-SHA256',
      'Sanctum',
      'RBAC',
      'Laravel Horizon',
      'Blade',
      'AJAX',
    ],
    achievements: [
      'Engineered a Laravel portal integrating Shopee and TikTok Shop Open APIs with the internal omnichannel system; implemented HMAC-SHA256 signing, token lifecycle handling, and cursor pagination.',
      'Built backend modules with migrations, relational models, Sanctum authentication, and RBAC; applied query optimization, caching, and pagination across marketplace features.',
      'Implemented scheduled marketplace sync and background queue jobs (Laravel Horizon) for campaign, ads, and performance data, including rate-limit and long-running request handling.',
      'Developed Blade dashboards and back-office interfaces with JavaScript/AJAX; wrote automated feature tests and collaborated through Git branches and pull requests.',
    ],
    is_featured: true,
  },
  {
    id: '2',
    title: 'Web Developer & QA Intern',
    company: 'PT Tiga Lintang Suminar',
    period: 'Dec 2024 - Apr 2025',
    location: 'Hybrid',
    status: 'Completed',
    skills: [
      'Laravel',
      'Midtrans API',
      'RajaOngkir API',
      'Postman',
      'Tailwind CSS',
      'Manual Testing',
      'UAT',
    ],
    achievements: [
      'Integrated Midtrans and RajaOngkir APIs into an e-commerce platform; developed a Laravel inventory REST API and validated endpoints using Postman.',
      'Performed manual testing and UAT, prepared technical documentation, and built responsive web interfaces using HTML, Tailwind CSS, and JavaScript.',
    ],
  },
  {
    id: '3',
    title: 'Freelance Full Stack Developer',
    company: 'Independent',
    period: '2024 - Present',
    location: 'Remote',
    status: 'Active',
    skills: ['Laravel', 'React', 'Next.js', 'Flutter', 'PHP', 'Supabase'],
    achievements: [
      'Delivered 10+ freelance web and mobile projects across Laravel, React, Next.js, Flutter, and PHP stacks.',
    ],
  },
]

export const defaultProjects: PortfolioProject[] = [
  {
    id: '1',
    title: 'LendLoop',
    description:
      'Peer-to-peer lending and item-sharing web platform engineered with clean backend architecture, role-based workflows, and structured database design.',
    image: '/placeholder.svg',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'REST API'],
    live_url: '#',
    github_url: 'https://github.com/nexuzz14/lendloop',
    badge: 'Featured',
  },
  {
    id: '2',
    title: 'Xolvon Platform',
    description:
      'Developed a NestJS/TypeScript REST API for an LMS and digital marketplace with JWT/Argon2 authentication, rate limiting, SQLite/Cloudflare D1 integration, presigned R2/S3 uploads, and Playwright end-to-end tests.',
    image: '/placeholder.svg',
    technologies: ['NestJS', 'TypeScript', 'SQLite', 'Cloudflare D1', 'Cloudflare R2', 'Playwright'],
    live_url: '#',
    github_url: 'https://github.com/nexuzz14',
    badge: 'Backend',
  },
  {
    id: '3',
    title: 'Orbit',
    description:
      'Built a cross-platform application using Flutter, Next.js, and Supabase; implemented offline-first bidirectional sync between local SQLite (Drift) and Supabase PostgreSQL with Row-Level Security (RLS) policies and pgTAP database tests.',
    image: '/placeholder.svg',
    technologies: ['Flutter', 'Next.js', 'Supabase', 'PostgreSQL', 'SQLite', 'pgTAP'],
    live_url: '#',
    github_url: 'https://github.com/nexuzz14',
    badge: 'Full-Stack',
  },
  {
    id: '4',
    title: 'BLU Transport CRM',
    description:
      'Migrated a legacy PHP Native CRM/TMS into Laravel 13, backed by PHPUnit regression and state-parity tests for critical workflows.',
    image: '/placeholder.svg',
    technologies: ['Laravel 13', 'PHP', 'MySQL', 'PHPUnit', 'Automated Testing'],
    live_url: '#',
    github_url: 'https://github.com/nexuzz14',
    badge: 'Backend',
  },
  {
    id: '5',
    title: 'POS BakeBliss',
    description:
      'Built and deployed a PWA POS used in live sales operations (951+ recorded transactions) featuring multi-role authentication, real-time analytics, Excel export, and Web Bluetooth receipt printing.',
    image: '/pos-login.png',
    technologies: ['React 19', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'PWA'],
    live_url: 'https://pos-demo-swart.vercel.app/',
    github_url: '#',
    badge: 'PWA',
  },
]

export const defaultSkills: PortfolioSkill[] = [
  { id: '1', name: 'PHP', category: 'Backend' },
  { id: '2', name: 'Laravel', category: 'Backend' },
  { id: '3', name: 'Livewire', category: 'Backend' },
  { id: '4', name: 'Node.js', category: 'Backend' },
  { id: '5', name: 'NestJS', category: 'Backend' },
  { id: '6', name: 'Express.js', category: 'Backend' },
  { id: '7', name: 'TypeScript', category: 'Backend' },
  { id: '8', name: 'JavaScript', category: 'Frontend' },
  { id: '9', name: 'React', category: 'Frontend' },
  { id: '10', name: 'Next.js', category: 'Frontend' },
  { id: '11', name: 'Flutter', category: 'Frontend' },
  { id: '12', name: 'Dart', category: 'Frontend' },
  { id: '13', name: 'Tailwind CSS', category: 'Frontend' },
  { id: '14', name: 'MySQL', category: 'Database & Cloud' },
  { id: '15', name: 'PostgreSQL', category: 'Database & Cloud' },
  { id: '16', name: 'SQLite', category: 'Database & Cloud' },
  { id: '17', name: 'Supabase', category: 'Database & Cloud' },
  { id: '18', name: 'Cloudflare', category: 'Database & Cloud' },
  { id: '19', name: 'Git', category: 'Tools & Testing' },
  { id: '20', name: 'Docker', category: 'Tools & Testing' },
  { id: '21', name: 'Postman', category: 'Tools & Testing' },
  { id: '22', name: 'Vitest', category: 'Tools & Testing' },
]

export const defaultCertificates: PortfolioCertificate[] = [
  {
    id: '1',
    title: 'Semifinalist — STACK GDGoC ITB Hackathon 2026',
    issuer: 'GDGoC ITB',
    date: 'Dec 2026',
    link: '',
    image: '',
  },
  {
    id: '2',
    title: 'Certificate of Contribution — Backend Engineer (XOL-DEV-2026-003)',
    issuer: 'PT Xolvon Kehidupan Cerdas Abadi',
    date: 'Dec 2026',
    link: 'https://xolvon.com/verify',
    image: '',
  },
  {
    id: '3',
    title: 'Front-End Web Development',
    issuer: 'Dicoding',
    date: 'Jan 2026',
    link: '',
    image: '',
  },
  {
    id: '4',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Coursera',
    date: 'Nov 2025',
    link: '',
    image: '',
  },
  {
    id: '5',
    title: 'AWS Back-End Academy (Cloud, Gen AI, JavaScript)',
    issuer: 'Dicoding',
    date: 'Aug 2025',
    link: '',
    image: '',
  },
  {
    id: '6',
    title: 'Junior Programmer (Junior Coder)',
    issuer: 'BNSP',
    date: 'Jul 2025',
    link: '',
    image: '',
  },
]

export const defaultEducation: PortfolioEducation[] = [
  {
    id: '1',
    institution: 'Universitas Negeri Semarang (UNNES)',
    degree: 'S1 Teknik Informatika (Undergraduate)',
    period: '2026 - Present',
    location: 'Semarang, Indonesia',
    status: 'Undergraduate',
    coursework: [
      'Programming Fundamentals (C++)',
      'Operating Systems & Linux',
      'Algorithms & Data Structures',
      'Software Engineering',
    ],
    achievements: [
      'Remastered Ubuntu 26.04.1 LTS into "DevNusa Linux 26.04", a bootable BIOS+UEFI educational developer distro (SquashFS layer merging via Python, xorriso/zstd ISO build pipeline, custom Plymouth/GDM branding, and offline Subiquity installer fixes).',
      'Built C++ algorithmic and console applications for Programming Fundamentals (DASPRO), including the DOMAS / FinTrack Console team project and an interactive web-based exam simulator (simulasi-uas-daspro).',
      'Completed Operating Systems (SO) Linux administration labs (Kali Linux, Linux file systems, CPU scheduling) and attended Red Hat Academy Day UNNES.',
    ],
    is_featured: true,
  },
  {
    id: '2',
    institution: 'SMK N 2 Magelang',
    degree: 'Software Engineering (RPL)',
    period: 'Aug 2022 - May 2025',
    location: 'Magelang, Indonesia',
    status: 'Graduated',
    gpa: '86.55',
    coursework: ['Software Engineering', 'Web Development', 'Database Systems', 'Mobile App Development'],
    achievements: [
      'Graduated with a final grade of 86.55/100 in Software Engineering (RPL / PPLG).',
      'Co-developed "Pagar Sakti" (Panduan Pencegahan dan Laporan Kekerasan Terintegrasi), an anti-bullying and anonymous reporting app launched with Cabang Dinas Pendidikan Wilayah VIII (Aug 2024) and piloted across 4 high schools in Kota Magelang.',
      'Built a 2D educational game using Unity Engine.',
    ],
  },
]

export async function getPortfolioData() {
  try {
    const [
      profileRes,
      projectsRes,
      experiencesRes,
      skillsRes,
      certificatesRes,
      educationRes,
    ] = await Promise.all([
      supabase.from('profile').select('*').limit(1).maybeSingle(),
      supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('experiences')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('skills')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('certificates')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('education')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true }),
    ])

    const dbProfile = profileRes.data
    const profile: PortfolioProfile = dbProfile
      ? {
          ...defaultProfile,
          ...dbProfile,
          resume_url: dbProfile.resume_url || DEFAULT_CV_PATH,
        }
      : defaultProfile

    const allProjects: PortfolioProject[] =
      projectsRes.data && projectsRes.data.length > 0 ? projectsRes.data : defaultProjects
    const experiences: PortfolioExperience[] =
      experiencesRes.data && experiencesRes.data.length > 0 ? experiencesRes.data : defaultExperiences
    const skills: PortfolioSkill[] =
      skillsRes.data && skillsRes.data.length > 0 ? skillsRes.data : defaultSkills
    const certificates: PortfolioCertificate[] =
      certificatesRes.data && certificatesRes.data.length > 0 ? certificatesRes.data : defaultCertificates
    const education: PortfolioEducation[] =
      educationRes.data && educationRes.data.length > 0 ? educationRes.data : defaultEducation

    return {
      profile,
      projects: allProjects.slice(0, 6),
      experiences,
      skills,
      certificates,
      education,
      stats: {
        projects: allProjects.length,
        experiences: experiences.length,
        skills: skills.length,
      },
    }
  } catch {
    return {
      profile: defaultProfile,
      projects: defaultProjects.slice(0, 6),
      experiences: defaultExperiences,
      skills: defaultSkills,
      certificates: defaultCertificates,
      education: defaultEducation,
      stats: {
        projects: defaultProjects.length,
        experiences: defaultExperiences.length,
        skills: defaultSkills.length,
      },
    }
  }
}

export async function getProjectsData(): Promise<{
  profile: PortfolioProfile
  projects: PortfolioProject[]
}> {
  try {
    const [profileRes, projectsRes] = await Promise.all([
      supabase.from('profile').select('*').limit(1).maybeSingle(),
      supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false }),
    ])

    const dbProfile = profileRes.data
    const profile: PortfolioProfile = dbProfile
      ? {
          ...defaultProfile,
          ...dbProfile,
          resume_url: dbProfile.resume_url || DEFAULT_CV_PATH,
        }
      : defaultProfile

    const projects: PortfolioProject[] =
      projectsRes.data && projectsRes.data.length > 0 ? projectsRes.data : defaultProjects

    return { profile, projects }
  } catch {
    return {
      profile: defaultProfile,
      projects: defaultProjects,
    }
  }
}
