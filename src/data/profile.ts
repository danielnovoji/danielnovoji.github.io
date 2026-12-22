// Everything about Daniel that the page shows, except projects (see projects.ts).
// Components hold no facts: an update is an edit here.

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  title: string;
  org: string;
  period: string;
  points: string[];
  /** Optional pointer to a project card on the same page. */
  more?: Link;
}

export interface Entry {
  title: string;
  org: string;
  period: string;
  detail?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  /** One plain sentence under the name. */
  tagline: string;
  /** Used for the meta description and link previews. */
  description: string;
  about: string[];
  email: string;
  github: Link;
  linkedin: Link;
  experience: Role[];
  education: Entry[];
  service: Entry[];
  skills: SkillGroup[];
}

export const profile: Profile = {
  name: 'Daniel Novojilovsky',
  title: 'Software Engineer',
  location: 'Israel',
  tagline: 'I write C and C++ on Linux, and build full-stack web apps with React, Next.js and Node.js.',
  description:
    'Daniel Novojilovsky, software engineer in Israel. C/C++ and Linux systems, full-stack with React and Node.js. Projects, experience and contact.',

  // His own words, verbatim. Rework only with his OK.
  about: [
    "I'm a software engineer with a C/C++ and Linux systems core and full-stack experience with React and Node.js. After my BSc in Computer Science, I chose an intensive full-time C/C++ program to dig into what really happens under the hood: how memory is mapped, how every bit shapes the data, and how the operating system manages it all. I believe software is judged by how it fails, so I design for clean shutdown, crash recovery, and no lost work under load, and I take ownership of results, not just tasks.",
  ],

  email: 'daniel21245@gmail.com',
  github: { label: 'github.com/danielnovoji', href: 'https://github.com/danielnovoji' },
  linkedin: {
    label: 'linkedin.com/in/daniel-novojilovsky',
    href: 'https://www.linkedin.com/in/daniel-novojilovsky',
  },

  experience: [
    {
      title: 'Full-Stack Developer (part-time)',
      org: 'Ezbit Ltd.',
      period: 'Nov 2026 – present',
      points: [
        'Building the website and CRM for a custom carpentry workshop, in Next.js, TypeScript and PostgreSQL, with security scans and accessibility tests on every push.',
      ],
      more: { label: 'Ezbit platform project', href: '#ezbit' },
    },
    {
      title: 'Student Intern, AI Developer',
      org: 'Lcontrol Ltd.',
      period: '2024 – 2025',
      points: [
        'In a team of three students, developed an AI security camera platform for real-time event detection and classification on camera feeds.',
        'Worked on connecting YOLO object detection models to the backend services and on the REST APIs that turn video streams into event alerts.',
        'Built React.js components for the live-feed and alert views, keeping them responsive under constant updates.',
      ],
    },
  ],

  education: [
    {
      title: 'BSc Computer Science',
      org: 'Ashkelon Academic College',
      period: '2022 – 2025',
    },
    {
      title: 'Software Development Program (C/C++)',
      org: 'Infinity Labs R&D',
      period: '2025 – 2026',
      detail:
        'An intensive full-time program in low-level C/C++ on Linux: memory management, multithreading, networking and design patterns.',
    },
  ],

  service: [
    {
      title: 'Sniper Sergeant',
      org: 'Paratroopers Brigade (Tsefa), IDF',
      period: '2019 – 2021',
      detail:
        "Trained a small group of snipers. Battalion Commander's excellence award for field training, and an excellence award for leadership during the Iron Swords War (reserve duty).",
    },
  ],

  skills: [
    { name: 'Languages', items: ['C', 'C++ (11/17)', 'Python', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
    {
      name: 'Systems',
      items: [
        'Multithreading',
        'POSIX threads',
        'Synchronization',
        'IPC',
        'Signals',
        'Sockets',
        'epoll',
        'Memory management',
        'Linux internals',
      ],
    },
    { name: 'Web', items: ['React', 'Next.js', 'Node.js', 'Express', 'REST APIs', 'WebSockets', 'JWT'] },
    { name: 'Data', items: ['PostgreSQL (Prisma)', 'MySQL', 'MongoDB', 'SQLite'] },
    {
      name: 'Security',
      items: [
        'OWASP Top 10',
        'SAST/DAST (Semgrep, OWASP ZAP)',
        'Secret scanning (gitleaks)',
        'RBAC',
        'CSRF',
        'CSP',
      ],
    },
    {
      name: 'Tools',
      items: [
        'Git',
        'GitHub Actions (CI/CD)',
        'Docker',
        'Playwright',
        'pytest',
        'GoogleTest',
        'GDB',
        'Valgrind',
        'CMake',
        'Linux',
      ],
    },
    { name: 'AI', items: ['Claude API', 'Claude Code', 'LangGraph', 'YOLO'] },
  ],
};
