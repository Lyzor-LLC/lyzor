import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Team } from "@/components/team";

const INVITE =
  "https://discord.com/oauth2/authorize?client_id=1449779503546241197";
const SUPPORT = "https://discord.gg/4K24dquaGz";
const GITHUB = "https://github.com/Lyzor-LLC";

const nav = [
  ["Product", "#product"],
  ["Services", "#services"],
  ["Team", "#team"],
  ["Contact", "#contact"],
];

const features = [
  ["Moderation", "Filters, anti-nuke and anti-raid to keep a server safe."],
  ["VoiceMaster", "Temporary voice channels that members own and control."],
  ["Music", "Queues, filters and lyrics, with Spotify, YouTube and SoundCloud."],
  ["Community", "Levels, giveaways, tickets, reaction roles and starboard."],
];

const services = [
  ["Discord bots", "Custom bots and integrations built around your community."],
  ["Web apps", "Sites and dashboards, from the first screen to deployment."],
  ["Operation", "Hosting, updates and support for what we ship."],
];

const primary =
  "rounded-md bg-gradient-to-r from-[#00a5cd] to-[#00c082] px-4 py-2 text-sm font-bold text-[#0e2031] transition-opacity hover:opacity-85";
const secondary =
  "rounded-md border border-white/15 px-4 py-2 text-sm transition-colors hover:bg-white/10";
const panel = "rounded-md border border-white/10 bg-white/5 p-5";

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <p className="text-xs uppercase tracking-[0.25em] text-[#00c082]">
        {label}
      </p>
      <h2 className="mt-3 mb-8 text-2xl font-bold sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="font-kode relative z-10 mx-auto w-full max-w-4xl px-6">
      <header className="sticky top-3 z-20 flex items-center justify-between gap-3 rounded-full border border-white/10 bg-[#0e2031]/80 px-4 py-2 backdrop-blur">
        <a href="#top" aria-label="lyzor, back to top" className="shrink-0">
          <Image src="/logo.svg" alt="" width={32} height={32} />
        </a>
        <nav className="flex gap-3 text-xs text-white/60 sm:gap-6 sm:text-sm">
          {nav.map(([name, href]) => (
            <a key={href} href={href} className="hover:text-white">
              {name}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section
          id="top"
          className="flex min-h-[80vh] flex-col items-center justify-center text-center"
        >
          <Image src="/logo.svg" alt="lyzor logo" width={200} height={200} priority />
          <h1 className="mt-2 text-5xl font-bold">lyzor</h1>
          <p className="mt-4 max-w-md text-white/60">
            We build and run digital products, from Discord bots to full apps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#product" className={primary}>
              See what we built
            </a>
            <a href="#contact" className={secondary}>
              Get in touch
            </a>
          </div>
        </section>

        <Section id="product" label="Product" title="lowest">
          <p className="max-w-2xl text-white/60">
            An all in one bot dedicated to providing the best experience to the
            best servers on Discord.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {features.map(([name, text]) => (
              <div key={name} className={panel}>
                <h3 className="font-bold">{name}</h3>
                <p className="mt-2 text-sm text-white/60">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={INVITE} target="_blank" className={primary}>
              Add to Discord
            </Link>
            <Link href="https://lowest.pro/" target="_blank" className={secondary}>
              lowest.pro
            </Link>
            <Link href="https://docs.lowest.pro/" target="_blank" className={secondary}>
              Docs
            </Link>
          </div>
        </Section>

        <Section id="services" label="Services" title="What we do">
          <div className="grid gap-3 sm:grid-cols-3">
            {services.map(([name, text]) => (
              <div key={name} className={panel}>
                <h3 className="font-bold">{name}</h3>
                <p className="mt-2 text-sm text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="team" label="Team" title="Who we are">
          <Team />
        </Section>

        <Section id="contact" label="Contact" title="Talk to us">
          <p className="max-w-xl text-white/60">
            Questions about lowest or a project of your own? Find us on Discord.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={SUPPORT} target="_blank" className={primary}>
              Join the Discord
            </Link>
            <Link href={GITHUB} target="_blank" className={secondary}>
              GitHub
            </Link>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8 text-xs text-white/40">
        © 2026 Lyzor LLC
      </footer>
    </div>
  );
}
