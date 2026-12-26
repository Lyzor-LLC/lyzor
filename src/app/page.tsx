import Image from "next/image";
import type { ReactNode } from "react";
import { Counter } from "@/components/site/counter";
import { Dither } from "@/components/site/dither";
import { Nav } from "@/components/site/nav";
import { Process } from "@/components/site/process";
import { Spotlight } from "@/components/site/spotlight";
import { Team } from "@/components/team";

const INVITE = "https://discord.com/oauth2/authorize?client_id=1449779503546241197";
const SUPPORT = "https://discord.gg/4K24dquaGz";
const GITHUB = "https://github.com/Lyzor-LLC";

export const revalidate = 300;

type Live = { users: number; servers: number; commands: number };

// Real numbers from lowest. If the API is down the page hides them.
async function getLive(): Promise<Live | null> {
  try {
    const res = await fetch("https://lowest.pro/api/lowest/live", { next: { revalidate } });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.users === "number" && typeof data.servers === "number" && typeof data.commands === "number"
      ? data
      : null;
  } catch {
    return null;
  }
}

const services = [
  ["Product Development", "Applications built from scratch, from the first screen to long term maintenance."],
  ["Infrastructure & Operations", "Deployments, monitoring and updates, so what we ship stays online."],
  ["Bot & Platform Development", "Custom Discord bots, integrations and tooling built around a community."],
  ["Technical Consulting", "A second pair of eyes on architecture, scaling and how to get it shipped."],
];

const stack = ["TypeScript", "Next.js", "React", "Tailwind CSS"];

function Heading({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <header className="max-w-xl">
      <p className="label">{label}</p>
      <h2 className="title mt-4">{title}</h2>
      {text && <p className="mt-3 text-soft">{text}</p>}
    </header>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="inline-block h-[0.8em] w-[0.8em] shrink-0 text-soft" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="label">{label}</dt>
      <dd className="mt-2 font-semibold">{children}</dd>
    </div>
  );
}

export default async function Home() {
  const live = await getLive();

  return (
    <>
      <Nav />
      <main id="top">
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
            <Dither />
          </div>
          <div className="page flex min-h-svh flex-col justify-end pb-24 pt-32 md:pb-14">
            <h1 className="text-[clamp(2.1rem,5.6vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              {live ? (
                <>
                  <span className="block">
                    <span className="swipe">
                      <Counter value={live.servers} />
                    </span>{" "}
                    communities.
                  </span>
                  <span className="block">
                    <span className="swipe [--swipe-delay:380ms]">
                      <Counter value={live.users} />
                    </span>{" "}
                    people.
                  </span>
                </>
              ) : (
                <>
                  <span className="block">Bots and apps,</span>
                  <span className="block">built to run.</span>
                </>
              )}
            </h1>
            <div className="mt-6 border-t border-line pt-5">
              <a href="#work" className="label border-b border-current pb-1 !text-text">
                See the products ↓
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="page scroll-mt-4 pt-20 md:pt-28">
          <Heading label="Products" title="What we've built" />
          <Spotlight className="mt-10">
            <a href="https://lowest.pro/" target="_blank" rel="noreferrer" className="spot group block rounded-[20px] p-2 md:grid md:grid-cols-[3fr_2fr] md:gap-2">
              <div className="relative aspect-[2.2/1] overflow-hidden rounded-[14px] md:aspect-auto md:min-h-[22rem]">
                <Image
                  src="/lowest.png"
                  alt="The lowest website"
                  fill
                  sizes="(min-width: 768px) 680px, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-col px-4 pb-4 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[1.375rem] font-medium leading-tight tracking-[-0.02em]">lowest</h3>
                  <Arrow />
                </div>
                <p className="mt-2 text-soft">
                  An all in one bot: moderation, security, voice channels, music and Last.fm.
                </p>
                <dl className="mt-auto flex flex-wrap justify-between gap-4 pt-8">
                  {live ? (
                    <>
                      <Stat label="People">{live.users.toLocaleString("en-US")}</Stat>
                      <Stat label="Servers">{live.servers.toLocaleString("en-US")}</Stat>
                      <Stat label="Commands">{live.commands.toLocaleString("en-US")}</Stat>
                    </>
                  ) : (
                    <Stat label="Live counts">Not reporting right now</Stat>
                  )}
                </dl>
              </div>
            </a>
          </Spotlight>
          <div className="mt-4 flex gap-6">
            <a href={INVITE} target="_blank" rel="noreferrer" className="label quiet">
              Add to Discord
            </a>
            <a href="https://docs.lowest.pro/" target="_blank" rel="noreferrer" className="label quiet">
              Docs
            </a>
          </div>
        </section>

        <section id="how" className="page pt-24 md:pt-36">
          <Heading
            label="How we work"
            title="From first line to every server."
            text="Every product follows the same path: built, shipped and operated by the same team."
          />
          <Process />
        </section>

        <section id="services" className="page pt-24 md:pt-36">
          <Heading
            label="Services"
            title="What we can do for you."
            text="Beyond our own products, we bring the same approach to work with others."
          />
          <Spotlight className="mt-10 grid gap-3 sm:grid-cols-2">
            {services.map(([name, text], i) => (
              <article key={name} className="spot cell flex min-h-[200px] flex-col justify-between gap-6 rounded-[20px] p-6" style={{ animationDelay: `${i * 90}ms` }}>
                <h3 className="text-xl font-medium tracking-[-0.02em]">{name}</h3>
                <p className="text-soft">{text}</p>
              </article>
            ))}
          </Spotlight>
          <p className="label mt-6">What we build with</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <section id="team" className="page pt-24 md:pt-36">
          <Heading label="Team" title="Who we are." />
          <div className="mt-10">
            <Team />
          </div>
        </section>

        <section id="write" className="page pb-16 pt-24 md:pb-20 md:pt-36">
          <div className="flex flex-col items-center text-center">
            <p className="label">Contact</p>
            <h2 className="title mt-4 max-w-[19ch]">Got something to say? Find us on Discord. We&apos;ll get back to you.</h2>
            <a href={SUPPORT} target="_blank" rel="noreferrer" className="star mt-9">
              <span className="star-body">
                Join the Discord <Arrow />
              </span>
            </a>
          </div>
          <dl className="mt-20 grid gap-x-12 gap-y-6 border-t border-line pt-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:mt-28">
            <div>
              <dt className="label">Company</dt>
              <dd className="mt-1 max-w-md">
                Lyzor LLC operates digital products ranging from Discord bots to full fledged apps.
              </dd>
            </div>
            <div>
              <dt className="label">Code</dt>
              <dd className="mt-1">
                <a href={GITHUB} target="_blank" rel="noreferrer" className="quiet">
                  github.com/Lyzor-LLC
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="page label flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <nav className="flex items-center gap-6" aria-label="Footer">
            <Image src="/logo.svg" alt="" width={18} height={18} />
            <a href="#write" className="quiet">
              Contact
            </a>
          </nav>
          <span>© 2026 Lyzor LLC</span>
        </div>
      </footer>
    </>
  );
}
