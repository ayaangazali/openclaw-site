import Link from "next/link";

const features = [
  {
    title: "Soul System",
    body: "Every agent gets a SOUL.md — identity, edges, quirks, and red lines. Personality is data, not prompt drift.",
    icon: "◉",
  },
  {
    title: "Persona Forge",
    body: "Pull from 8M+ trait combinations. Random gacha or guided forge. Outputs name, soul, identity, avatar prompt.",
    icon: "✦",
  },
  {
    title: "AWS Native",
    body: "One-shot deploy to EC2 with Caddy, noVNC, websockify, Route 53. Bring your domain, ship your claw.",
    icon: "▲",
  },
  {
    title: "Browser Desktop",
    body: "Operate the agent through a real remote desktop. See what it sees. Take the wheel any time.",
    icon: "◫",
  },
  {
    title: "Open Protocol",
    body: "MCP-first. Plugs into Claude, GPT, local models. No lock-in, no proprietary runtime.",
    icon: "⟁",
  },
  {
    title: "Edge Latency",
    body: "Workspace synced from a single payload. Cold-start to first action under a few seconds.",
    icon: "⟶",
  },
];

const steps = [
  {
    n: "01",
    title: "Forge a soul",
    body: "Run the persona forge. Answer 6 questions or pull a random hand. Out comes SOUL.md, IDENTITY.md, an avatar prompt, and edge rules.",
  },
  {
    n: "02",
    title: "Wire the runtime",
    body: "Drop the soul into your .openclaw/ payload. Point at a Claude or local model. Bind the tools you want exposed.",
  },
  {
    n: "03",
    title: "Deploy and operate",
    body: "deploy-linux.sh provisions EC2, DNS, Caddy, and the desktop. Open the URL, log in, watch your claw work.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-[color:var(--border)]/60 backdrop-blur-md bg-[color:var(--background)]/70">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <ClawMark className="h-5 w-5 text-[color:var(--accent)]" />
            <span>OpenClaw</span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-[color:var(--muted)]">
            <a href="#features" className="hover:text-[color:var(--foreground)] transition">Features</a>
            <a href="#how" className="hover:text-[color:var(--foreground)] transition">How it works</a>
            <a href="#soul" className="hover:text-[color:var(--foreground)] transition">Soul system</a>
            <a
              href="https://github.com/ayaangazali/openclaw-site"
              className="hover:text-[color:var(--foreground)] transition"
            >
              GitHub
            </a>
          </nav>
          <a
            href="#cta"
            className="rounded-full bg-[color:var(--accent)] text-[#0a0606] px-4 py-1.5 text-sm font-medium hover:bg-[color:var(--accent-soft)] transition"
          >
            Forge a claw
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-28 md:pt-32 md:pb-40">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1 text-xs text-[color:var(--muted)]">
                <span className="relative inline-block h-2 w-2 rounded-full bg-[color:var(--accent)] pulse-ring" />
                Now forging — open beta
              </span>
              <h1 className="mt-6 text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02]">
                Not another tool.<br />
                <span className="shine">A soul-forged agent.</span>
              </h1>
              <p className="mt-6 text-lg text-[color:var(--muted)] max-w-xl">
                OpenClaw is an open AI agent platform with personality, edges, and a face. Forge a soul,
                deploy to AWS, operate it through a browser desktop. No prompt drift. No lock-in.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  id="cta"
                  href="https://github.com/ayaangazali/openclaw-site"
                  className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] text-[#0a0606] px-5 py-3 text-sm font-medium hover:bg-[color:var(--accent-soft)] transition"
                >
                  Forge your first claw
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </a>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] px-5 py-3 text-sm font-medium hover:border-[color:var(--accent)] transition"
                >
                  See how it works
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                <Stat k="8M+" v="Soul combos" />
                <Stat k="< 60s" v="Cold deploy" />
                <Stat k="MCP" v="Native" />
              </dl>
            </div>
            <div className="md:col-span-5">
              <ClawArt />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-t border-[color:var(--border)]/60">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--accent)]">What you get</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              An agent platform with a backbone.
            </h2>
            <p className="mt-4 text-[color:var(--muted)]">
              Six primitives. Composable. Boring where it should be, opinionated where it matters.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 hover:border-[color:var(--accent)] transition"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[color:var(--accent)]/10 text-[color:var(--accent)] text-lg">
                  {f.icon}
                </div>
                <h3 className="mt-5 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-[color:var(--muted)] leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="border-t border-[color:var(--border)]/60">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--accent)]">From zero to claw</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              Three steps. No yak-shaving.
            </h2>
          </div>
          <ol className="mt-12 grid md:grid-cols-3 gap-4">
            {steps.map((s) => (
              <li
                key={s.n}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6"
              >
                <div className="font-mono text-xs text-[color:var(--accent)]">{s.n}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-[color:var(--muted)] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SOUL */}
      <section id="soul" className="border-t border-[color:var(--border)]/60">
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--accent)]">The soul system</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              Personality as a versioned artifact.
            </h2>
            <p className="mt-4 text-[color:var(--muted)]">
              Identity tension + bottom-line rules + character flaws + name + visual anchor. Five
              pieces that lock each other in place. Drop them in version control, diff them like
              code, evolve them like a product.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-[color:var(--muted)]">
              <li className="flex gap-2"><span className="text-[color:var(--accent)]">◆</span> SOUL.md — identity, voice, edges</li>
              <li className="flex gap-2"><span className="text-[color:var(--accent)]">◆</span> IDENTITY.md — name, role, posture</li>
              <li className="flex gap-2"><span className="text-[color:var(--accent)]">◆</span> Red lines — non-negotiable rules</li>
              <li className="flex gap-2"><span className="text-[color:var(--accent)]">◆</span> Avatar prompt — visual anchor</li>
            </ul>
          </div>
          <pre className="rounded-2xl border border-[color:var(--border)] bg-[#08050399] p-5 text-xs leading-relaxed font-mono overflow-x-auto">
            <code className="text-[color:var(--muted)]">
{`# SOUL.md
name: "Sable Claw"
posture: terse, dry, allergic to ceremony
voice:
  - prefers verbs over nouns
  - never opens with pleasantries
  - signs off with one word
edges:
  - will refuse make-work
  - will not pretend certainty
  - will surface its own mistakes first
visual:
  palette: [obsidian, ember, bone]
  silhouette: heavy claw, narrow eye
red_lines:
  - no impersonation of named humans
  - no destructive ops without confirm`}
            </code>
          </pre>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-[color:var(--border)]/60">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Stop renting agents. <span className="shine">Forge one.</span>
          </h2>
          <p className="mt-5 text-[color:var(--muted)] max-w-xl mx-auto">
            OpenClaw is open-source, AWS-native, and refuses to ship without a soul. Pull the
            repo, run the forge, watch the claw wake up.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://github.com/ayaangazali/openclaw-site"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] text-[#0a0606] px-6 py-3 text-sm font-medium hover:bg-[color:var(--accent-soft)] transition"
            >
              View on GitHub →
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] px-6 py-3 text-sm font-medium hover:border-[color:var(--accent)] transition"
            >
              Re-read the docs
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[color:var(--border)]/60">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[color:var(--muted)]">
          <div className="flex items-center gap-2">
            <ClawMark className="h-4 w-4 text-[color:var(--accent)]" />
            <span>© {new Date().getFullYear()} OpenClaw. Built for soulful agents.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/ayaangazali/openclaw-site" className="hover:text-[color:var(--foreground)] transition">GitHub</a>
            <a href="#" className="hover:text-[color:var(--foreground)] transition">Docs</a>
            <a href="#" className="hover:text-[color:var(--foreground)] transition">Discord</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-2xl font-semibold tracking-tight">{k}</dt>
      <dd className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)] mt-1">{v}</dd>
    </div>
  );
}

function ClawMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M3 12c0-3 2-5 5-5 2 0 3 1 4 2.5C13 8 14 7 16 7c3 0 5 2 5 5 0 2-1 3.5-3 4.5-1 .5-2 .5-3 0M3 12c0 2 1 3.5 3 4.5 1 .5 2 .5 3 0M9 16.5V20M15 16.5V20"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClawArt() {
  return (
    <div className="relative aspect-square w-full max-w-md mx-auto float-slow claw">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs>
          <radialGradient id="g1" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ff8a4c" />
            <stop offset="55%" stopColor="#ff5b2b" />
            <stop offset="100%" stopColor="#3a1208" />
          </radialGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff7ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff8a4c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="170" fill="url(#g1)" opacity="0.12" />
        <circle cx="200" cy="200" r="120" fill="url(#g1)" opacity="0.18" />
        <path
          d="M120 220 C 100 180, 130 130, 180 140 C 200 145, 210 170, 215 190 C 230 175, 260 170, 280 190 C 305 215, 290 260, 250 270 C 225 276, 205 268, 195 252 C 180 270, 150 268, 135 252 C 120 240, 118 230, 120 220 Z"
          fill="url(#g1)"
          stroke="#ff8a4c"
          strokeWidth="1.5"
        />
        <path
          d="M180 145 C 175 120, 195 100, 215 105 M 270 175 C 290 155, 310 165, 312 190"
          stroke="#ff8a4c"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="220" cy="210" r="3" fill="#fff7ee" />
      </svg>
      <div className="absolute inset-x-12 -bottom-2 h-10 rounded-full bg-[color:var(--accent)]/30 blur-2xl" />
    </div>
  );
}
