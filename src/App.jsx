import React, { useState } from 'react';
import {
  Code2,
  Briefcase,
  Mail,
  FileText,
  ExternalLink,
  Lock,
  Play,
  Sun,
  Moon,
  Terminal,
  Cpu,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

const PROJECTS = [
  {
    title: 'RBT Concepts AutoPOS',
    badge: 'Built with Antigravity',
    summary:
      'A complete billing and stock-tracking system for car accessory shops. Staff can bill customers quickly on a laptop or phone, while the owner can check real-time inventory and profits remotely without exposing sensitive cost data.',
    stack: ['React', 'Node.js', 'Express', 'SQLite (WAL)', 'Capacitor Android'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    demoUrl: '#demo-autopos',
    repoUrl: null,
  },
  {
    title: 'AtithiSetu Chhattisgarh',
    badge: 'Hospitality',
    summary:
      'An all-in-one manager for cafes and small hotels. It handles table orders, kitchen screens, room bookings, staff attendance, and salary slips in one place so nothing gets lost at the end of a shift.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'REST API'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    demoUrl: '#demo-atithisetu',
    repoUrl: null,
  },
  {
    title: 'HospitalOS India',
    badge: 'Healthcare',
    summary:
      'A digital front-desk and bed-management system for small hospitals and clinics. It replaces paper registers with instant patient IDs, doctor token queues, and a live view of available ICU and general beds.',
    stack: ['React', 'Vite', 'Express', 'SQLite'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    demoUrl: '#demo-hospitalos',
    repoUrl: null,
  },
  {
    title: 'CG Tender Intelligence',
    badge: 'Automation',
    summary:
      'An Android app that automatically watches government tender portals in Chhattisgarh and sends clean alerts on new bids, deadline changes, and awarded contracts so contractors never miss an opportunity.',
    stack: ['Python', 'Android', 'Automation', 'Data Pipelines'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    demoUrl: '#demo-tender',
    repoUrl: null,
  },
  {
    title: 'Physioplus Clinic',
    badge: 'Healthcare',
    summary:
      'An offline-first tablet app for physiotherapy clinics. Doctors can log patient visits, treatment history, and daily earnings right at the bedside—even when the clinic Wi-Fi is down.',
    stack: ['React', 'TypeScript', 'Dexie.js', 'Capacitor Android'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    image: '/media/physioplus-clinic.png',
    demoUrl: '#demo-physioplus',
    repoUrl: null,
  },
  {
    title: 'Shiv Transport',
    badge: 'Logistics',
    summary:
      'A bilingual (English & Hindi) website for a transport and crane service in Bilaspur, making it effortless for both corporate clients and local operators to book and coordinate fleet services.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    image: '/media/shiv-transport.png',
    demoUrl: '#demo-shivtransport',
    repoUrl: null,
  },
  {
    title: 'Matka Chai',
    badge: 'Small Business',
    summary:
      'A simple mobile credit ledger (Khata) and stock tracker for tea stalls and small shops, helping owners record daily sales, pending customer tabs, and low-stock alerts in seconds.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Capacitor Android'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    demoUrl: '#demo-matkachai',
    repoUrl: null,
  },
  {
    title: 'VNM Solar Form',
    badge: 'Clean Energy',
    summary:
      'A digital consent portal for a 72-flat apartment society to collect owner approvals and electricity-credit preferences for rooftop solar, complete with printable receipts and automatic Google Sheets tracking.',
    stack: ['HTML/CSS/JS', 'Google Apps Script'],
    visibility: 'Private / Case Study',
    isPrivate: true,
    image: '/media/vnm-solar-form.png',
    demoUrl: '#demo-vnmsolar',
    repoUrl: null,
  },
];

const SKILLS = [
  {
    group: 'Frontend / UI',
    icon: Layers,
    items: ['React', 'Vite', 'Tailwind CSS', 'HTML/CSS/JS', 'Capacitor (Android)'],
  },
  {
    group: 'Backend / Data',
    icon: Cpu,
    items: ['Node.js', 'Express', 'SQLite (WAL)', 'Python', 'REST APIs', 'RBAC'],
  },
  {
    group: 'Automation / Tooling',
    icon: Terminal,
    items: ['Git & GitHub', 'Windows Services', 'Cloudflare Tunnels', 'AI-Assisted Workflows'],
  },
];

export default function App() {
  const [dark, setDark] = useState(true);

  const bg = dark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900';
  const muted = dark ? 'text-zinc-400' : 'text-zinc-600';
  const border = dark ? 'border-zinc-800' : 'border-zinc-200';
  const cardBg = dark ? 'bg-zinc-900/60 hover:bg-zinc-900' : 'bg-white hover:bg-zinc-50';
  const pillBg = dark ? 'bg-zinc-800/80 text-zinc-300' : 'bg-zinc-100 text-zinc-700';

  return (
    <div className={`min-h-screen transition-colors duration-200 ${bg}`}>
      {/* Top Nav */}
      <header className={`border-b ${border}`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-mono text-sm font-semibold tracking-tight">
            sai.shyam.vanka
          </span>
          <div className="flex items-center gap-4">
            <a href="#projects" className={`text-sm font-medium ${muted} hover:underline`}>
              Projects
            </a>
            <a href="#stack" className={`text-sm font-medium ${muted} hover:underline`}>
              Stack
            </a>
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className={`rounded-lg border p-2 transition ${border} ${cardBg}`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 space-y-24">
        {/* Hero */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for custom builds &amp; systems work
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Sai Shyam Vanka
            </h1>
            <p className={`max-w-2xl text-lg leading-relaxed ${muted}`}>
              Builder across custom software &amp; POS systems, automotive tech, and workflow automation. I ship practical, reliable tools that solve real operational bottlenecks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://github.com/saishyamvanka"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${border} ${cardBg}`}
            >
              <Briefcase className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="mailto:hello@example.com"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${border} ${cardBg}`}
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
            <a
              href="#resume"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${border} ${cardBg}`}
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
              <p className={`mt-1 text-sm ${muted}`}>
                Production systems, internal tools, and automation pipelines.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className={`flex flex-col justify-between rounded-xl border p-6 transition ${border} ${cardBg}`}
              >
                <div className="space-y-4">
                  {project.image && (
                    <div className={`overflow-hidden rounded-lg border ${border}`}>
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className="h-44 w-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-md bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                      {project.badge}
                    </span>
                  </div>

                  <p className={`text-sm leading-relaxed ${muted}`}>
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-md px-2 py-0.5 font-mono text-xs ${pillBg}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`mt-6 flex items-center justify-between border-t pt-4 text-xs font-medium ${border}`}>
                  <a
                    href={project.demoUrl}
                    className="inline-flex items-center gap-1.5 text-emerald-400 hover:underline"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Live Demo / Video
                  </a>

                  {project.isPrivate ? (
                    <span className={`inline-flex items-center gap-1.5 ${muted}`}>
                      <Lock className="h-3.5 w-3.5" />
                      {project.visibility}
                    </span>
                  ) : (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 hover:underline ${muted}`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills & Stack */}
        <section id="stack" className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Skills &amp; Stack</h2>
            <p className={`mt-1 text-sm ${muted}`}>
              Core technologies I use to build and ship software.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {SKILLS.map(({ group, icon: Icon, items }) => (
              <div
                key={group}
                className={`rounded-xl border p-5 ${border} ${cardBg}`}
              >
                <div className="mb-3 flex items-center gap-2 font-semibold">
                  <Icon className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm">{group}</span>
                </div>
                <ul className={`space-y-1.5 text-sm ${muted}`}>
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <ArrowUpRight className="h-3 w-3 text-emerald-500/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={`border-t ${border}`}>
        <div className={`mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs sm:flex-row ${muted}`}>
          <span>© {new Date().getFullYear()} Sai Shyam Vanka</span>
          <span>Built with React, Vite &amp; Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
