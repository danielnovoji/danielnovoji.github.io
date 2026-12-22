// Projects shown on the page. Facts come from the public READMEs and Daniel's master CV only.

import type { Link } from './profile';

export interface ExampleCard {
  caption: string;
  title: string;
  lines: string[];
  actions: string[];
  footnote?: string;
}

export interface FeaturedProject {
  /** Anchor id, so other sections can link to the card. */
  id: string;
  name: string;
  tagline: string;
  problem: string;
  built: string;
  /** Optional pipeline, shown as a row of steps. */
  flow?: string[];
  how: string[];
  stack: string[];
  /** Testing and process facts, one short paragraph. */
  notes?: string;
  links: Link[];
  /** Shown when there is no public link, e.g. "Private repository". */
  linkNote?: string;
  example?: ExampleCard;
}

export interface SmallProject {
  name: string;
  language: string;
  description: string;
  links: Link[];
  linkNote?: string;
}

const gh = (repo: string): Link => ({
  label: 'Code on GitHub',
  href: `https://github.com/danielnovoji/${repo}`,
});

export const featured: FeaturedProject[] = [
  {
    id: 'ezbit',
    name: 'Ezbit platform',
    tagline: 'Website and CRM for a custom carpentry workshop',
    problem:
      'A custom carpentry workshop needed a website, and one place where staff and clients share the details of each project.',
    built:
      'A public website in Hebrew (RTL), English and Russian, and a CRM with a client portal for project sheets, pricing, payments and files. The CRM has real users, mostly staff for now, in testing before the official release.',
    how: [
      'Role-based access for staff, clients and architects, checked on the server for every request. Hardened JWT sessions, origin (CSRF) and bot checks, rate limiting, a strict CSP and short-lived signed file links.',
      'Every push runs secret scanning (gitleaks), SAST (Semgrep), dependency audits and a passive DAST baseline scan (OWASP ZAP). The ZAP scan found a form that could put visitors’ personal details in URLs, and I fixed it.',
      'Every push also runs accessibility tests in three browsers (Playwright). A release is one merge to main.',
      'Weekly encrypted backups through a read-only role, with a tested restore.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'GitHub Actions', 'Playwright'],
    links: [],
    linkNote: 'Private repository',
  },
  {
    id: 'jobagent',
    name: 'jobagent',
    tagline: 'My job-search agent',
    problem:
      'Job hunting means checking many career sites, judging each role against your CV, and tailoring the CV every time.',
    built:
      'An agent that runs 24/7 in Docker. It finds roles at 20+ companies, scores each one against my CV with the Claude API, prepares a tailored one-page CV, and waits for my OK on Telegram before anything goes out.',
    flow: [
      'Career APIs + LinkedIn alerts',
      'Filter + dedupe',
      'Score with Claude',
      'Tailor a one-page CV',
      'Approve / Skip on Telegram',
      'Track in Google Sheets',
    ],
    how: [
      'Sources are career-site APIs (Workday, Greenhouse, SmartRecruiters, Comeet and others) plus LinkedIn alert emails. Filtering by location and seniority, in English and Hebrew, and dedupe across sources run first, so a role reaches the model only once.',
      'Each role is scored against the CV versions that fit it, and the best one is attached. The model may rewrite only the title and summary, sees only an allow-listed set of facts, and its output is validated. If it fails, the base summary goes out instead.',
      'The CV renders to a one-page PDF with LibreOffice, and a test fails if any version runs to two pages. Nothing is sent without Approve.',
      'Each application becomes a row in a Google Sheet. When a company replies, the agent proposes the new stage and asks before changing the cell.',
    ],
    stack: ['Python', 'Claude API', 'Docker', 'SQLite', 'Telegram bot', 'Google Sheets API', 'Gmail', 'LibreOffice'],
    notes:
      '750+ pytest tests, run on saved responses, never live sites. A pre-commit leak guard keeps personal data out of the public repo. Built with Claude Code.',
    links: [gh('jobagent')],
    // From the README; the job is fictional.
    example: {
      caption: 'A match card on Telegram (fictional job)',
      title: 'Acme Systems — Junior C++ Engineer',
      lines: [
        'Match: 82% · variant: systems',
        'Strong fit: C++ on Linux, multithreading and sockets all match the role. Gap: no CUDA.',
        'Prep: review CUDA basics before an interview',
        'Job number: JR0012345',
      ],
      actions: ['Approve ✓', 'Skip ✗'],
      footnote: '+ CV PDF attached, summary tailored to this role',
    },
  },
  {
    id: 'invoices',
    name: 'Gmail invoice collector',
    tagline: 'Invoices from Gmail, filed by month in Google Drive',
    problem:
      'Every month a small business has to dig last month’s invoices out of the inbox and send them to the accountant.',
    built:
      'A Google Apps Script that runs every day at 06:00 in the user’s own Google account, with no server. It files invoices from Gmail into monthly Drive folders, split into incoming and outgoing and by document type. On the 5th of each month it emails a summary to the owner, and to the accountant if set.',
    how: [
      'Reads the date printed on the invoice through Drive’s text recognition, so a Nov 30 invoice that arrives on Dec 2 lands in November.',
      'Tells the owner’s invoices from suppliers’ when both come through the same invoicing service, using the Reply-To line.',
      'Finds duplicates by file content, labels link-only emails for the owner to handle, and resumes cleanly after Apps Script’s 6-minute limit.',
      'Minimal permissions: Drive access only to files it created.',
    ],
    stack: ['JavaScript', 'Google Apps Script', 'Gmail', 'Google Drive', 'Node test runner'],
    notes:
      'Unit and end-to-end tests on Node’s test runner, against an in-memory fake of Gmail and Drive. The README, in English and Hebrew, is written for non-developers.',
    links: [gh('gmail-invoice-collector')],
  },
];

export const more: SmallProject[] = [
  {
    name: 'RAM File System',
    language: 'C++',
    description:
      'A thread-safe in-memory filesystem: hierarchical directories, file handles for read, write and append, seek with per-handle offsets, permissions, metadata and capacity accounting. Public methods take the lock and call an unlocked core, so composed operations share one lock without recursive deadlock. Tested under AddressSanitizer, UBSan and ThreadSanitizer in CI.',
    links: [gh('ram_file_system')],
  },
  {
    name: 'Banking Application',
    language: 'Node.js, Express, React, MongoDB',
    description:
      'A REST API and a React front end with JWT auth. Sender identity comes from the signed JWT, not from client data. It has an AI assistant built with LangGraph.',
    links: [],
  },
];
