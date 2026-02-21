'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import AuraBackground from './AuraBackground';
import data from '@/data/system_data.json';

type AppId = 'explorer' | 'terminal' | 'library' | 'skills' | 'certificates';

type WindowState = {
  id: AppId;
  title: string;
  minimized: boolean;
  maximized: boolean;
  z: number;
};

function ExplorerApp() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {data.projects.map((project) => (
        <article key={project.name} className="glass rounded-xl p-4">
          <h3 className="font-semibold text-cyan-200">{project.name}</h3>
          <p className="mt-2 text-sm text-slate-200/90">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full bg-cyan-500/20 px-2 py-1 text-xs text-cyan-100">
                {item}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function TerminalApp() {
  const [lines, setLines] = useState<string[]>(['AuraOS shell ready. Try: whoami, socials']);
  const [input, setInput] = useState('');

  const runCommand = (cmd: string) => {
    const normalized = cmd.trim().toLowerCase();
    if (!normalized) return;
    const responses: Record<string, string> = {
      whoami: data.profile.bio,
      socials: `Telegram: ${data.profile.socials.telegram}`
    };
    const output = responses[normalized] ?? `Command not found: ${normalized}`;
    setLines((prev) => [...prev, `> ${normalized}`, output]);
  };

  return (
    <div className="space-y-3">
      <div className="h-56 overflow-auto rounded-lg bg-black/40 p-3 font-mono text-sm">
        {lines.map((line, index) => (
          <div key={`${line}-${index}`} className="text-emerald-300">
            {line}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
      >
        <input
          className="w-full rounded-lg border border-emerald-300/30 bg-black/40 px-3 py-2 font-mono text-sm outline-none focus:border-emerald-300"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command"
        />
      </form>
    </div>
  );
}

function LibraryApp() {
  const [insight, setInsight] = useState(data.philosophy.insights[0]);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {data.philosophy.authors.map((author) => (
          <div key={author} className="glass rounded-xl p-4 text-center">
            <div className="text-2xl">📖</div>
            <p className="mt-2">{author}</p>
          </div>
        ))}
      </div>
      <button
        className="rounded-lg bg-violet-400/25 px-3 py-2 text-sm text-violet-100"
        onClick={() => setInsight(data.philosophy.insights[Math.floor(Math.random() * data.philosophy.insights.length)])}
      >
        Generate Deep Insight
      </button>
      <p className="rounded-lg bg-white/10 p-3 text-sm text-slate-100">{insight}</p>
    </div>
  );
}

function SkillsApp() {
  return (
    <div className="space-y-3">
      {data.skills.map((skill) => (
        <div key={skill.name}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className="h-2 rounded bg-white/10">
            <div className="h-2 rounded bg-cyan-300" style={{ width: `${skill.level}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function CertificatesApp() {
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {data.certificates.map((cert) => (
          <button key={cert.name} onClick={() => setZoom(cert.name)} className="glass rounded-xl p-4 text-left">
            <p className="font-semibold">{cert.name}</p>
            <p className="text-sm text-slate-200/80">{cert.issuer}</p>
            <p className="text-xs text-slate-300/70">{cert.year}</p>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {zoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 grid place-items-center bg-black/70"
            onClick={() => setZoom(null)}
          >
            <motion.div initial={{ scale: 0.7 }} animate={{ scale: 1 }} exit={{ scale: 0.7 }} className="glass rounded-2xl p-8">
              <h3 className="text-xl">{zoom}</h3>
              <p className="text-sm text-slate-200">Verified Certificate</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const contentMap: Record<AppId, React.ReactNode> = {
  explorer: <ExplorerApp />,
  terminal: <TerminalApp />,
  library: <LibraryApp />,
  skills: <SkillsApp />,
  certificates: <CertificatesApp />
};

export default function AuraOS() {
  const [booting, setBooting] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [zCount, setZCount] = useState(5);
  const [windows, setWindows] = useState<WindowState[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const openApp = (id: AppId, title: string) => {
    setZCount((z) => z + 1);
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        return prev.map((w) => (w.id === id ? { ...w, minimized: false, z: zCount + 1 } : w));
      }
      return [...prev, { id, title, minimized: false, maximized: false, z: zCount + 1 }];
    });
  };

  const updateWindow = (id: AppId, update: Partial<WindowState>) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...update } : w)));
  };

  if (booting) {
    return (
      <main className="grid h-screen place-items-center bg-black text-cyan-300">
        <div className="text-center">
          <p className="text-xl">Initializing AuraOS Kernel...</p>
          <div className="mt-4 h-1 w-72 overflow-hidden rounded-full bg-cyan-400/20">
            <motion.div className="h-full bg-cyan-300" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1.4 }} />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="relative h-screen w-full p-4 md:p-8"
      onMouseMove={(e) => setPointer({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 })}
    >
      <AuraBackground pointer={pointer} />

      <section className="glass icon-grid relative z-10 grid w-full max-w-3xl gap-3 rounded-2xl p-4 md:w-[430px]">
        {data.apps.map((app) => (
          <button key={app.id} onClick={() => openApp(app.id as AppId, app.name)} className="rounded-xl bg-white/10 p-3 text-center hover:bg-white/20">
            <div className="text-3xl">{app.icon}</div>
            <p className="mt-2 text-xs">{app.desktopLabel}</p>
          </button>
        ))}
      </section>

      <div className="hidden md:block">
        {windows
          .filter((w) => !w.minimized)
          .map((window) => (
            <motion.div
              drag={!window.maximized}
              dragMomentum={false}
              key={window.id}
              onMouseDown={() => { setZCount((z) => z + 1); updateWindow(window.id, { z: zCount + 1 }); }}
              className={`glass absolute top-24 w-[540px] rounded-2xl ${window.maximized ? 'left-4 right-4 top-4 h-[calc(100vh-2rem)] w-auto' : 'left-24 h-[430px]'}`}
              style={{ zIndex: window.z }}
            >
              <header className="flex items-center justify-between border-b border-white/15 px-4 py-2">
                <span className="text-sm">{window.title}</span>
                <div className="flex gap-2">
                  <button onClick={() => updateWindow(window.id, { minimized: true })}>🟡</button>
                  <button onClick={() => updateWindow(window.id, { maximized: !window.maximized })}>🟢</button>
                  <button onClick={() => setWindows((prev) => prev.filter((w) => w.id !== window.id))}>🔴</button>
                </div>
              </header>
              <div className="relative h-[calc(100%-42px)] overflow-auto p-4">{contentMap[window.id]}</div>
            </motion.div>
          ))}
      </div>

      <section className="glass relative z-10 mt-4 space-y-3 rounded-2xl p-4 md:hidden">
        <h2 className="text-sm uppercase text-slate-300">Mobile OS</h2>
        {data.apps.map((app) => (
          <details key={`${app.id}-mobile`} className="rounded-lg bg-white/10 p-3">
            <summary>{app.name}</summary>
            <div className="mt-3">{contentMap[app.id as AppId]}</div>
          </details>
        ))}
      </section>
    </main>
  );
}
