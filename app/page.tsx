"use client";
import { useState } from "react";
import WaitlistForm from "./components/WaitListForm";
import WaitListForm from "./components/WaitListForm";

const FORM_ACTION = "https://app.router.so/api/endpoints/rav7q1ze";

export default function UseIdeaLanding() {
  const [lang, setLang] = useState<"fr" | "en">("en");

  const t = (key: string) => {
    const dict: Record<string, Record<string, string>> = {
      fr: {
        brand: "Ideazura",
        tagline: "Ne perdez plus vos idées.",
        sub: "Un assistant IA qui transforme vos idées brutes en plans d’action clairs, prêts à publier.",
        cta: "Prévenez‑moi quand c’est prêt",
        firstName: "Prénom",
        email: "Adresse e‑mail",
        ps: "PS : Un guide Next.js + IA vous sera offert quand vous rejoignez la liste d’attente ✨",
        blockTitle: "Comment ça marche ?",
        p1t: "Capture instantanée",
        p1d: "Notez vos idées en 2 s (texte, audio, photo).",
        p2t: "Plan d’action IA",
        p2d: "Résumé + étapes prêtes pour TikTok, YouTube, LinkedIn…",
        p3t: "Rappels intelligents",
        p3d: "Ne laissez plus mourir une idée ; publiez régulièrement.",
        problemKicker: "Le problème",
        problemLine:
          "Les créateurs perdent chaque jour leurs meilleures idées – éparpillées dans Notes, WhatsApp, Docs…",
        trust: "Pensé pour créateurs, freelances et social media managers.",
        notify: "Notifier",
        langLabel: "FR",
      },
      en: {
        brand: "Ideazura",
        tagline: "Never lose your ideas again.",
        sub: "An AI assistant that turns raw ideas into clear, publish‑ready action plans.",
        cta: "Notify me when it’s ready",
        firstName: "First name",
        email: "Email address",
        ps: "PS: Get a free Next.js + AI starter as soon as you join the waitlist ✨",
        blockTitle: "How it works",
        p1t: "Instant capture",
        p1d: "Save ideas in 2s (text, audio, photo).",
        p2t: "AI action plan",
        p2d: "Summary + steps tailored for TikTok, YouTube, LinkedIn…",
        p3t: "Smart reminders",
        p3d: "Never let an idea die; publish consistently.",
        problemKicker: "The problem",
        problemLine:
          "Creators lose their best ideas daily — scattered across Notes, WhatsApp, and Docs…",
        trust: "Built for creators, freelancers, and social media managers.",
        notify: "Notify",
        langLabel: "EN",
      },
    };
    return dict[lang][key] || key;
  };

  return (
    <main>
      {/* Background glow */}
      <div className='pointer-events-none absolute inset-0 overflow-hidden'>
        <div className='absolute -top-32 -left-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl' />
        <div className='absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-3xl' />
      </div>

      <header className='relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6'>
        <div className='flex items-center gap-3'>
          <div className='grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-400 text-[#0B1020] font-black'>
            IZ
          </div>
          <span className='text-lg font-semibold tracking-wide'>
            {t("brand")}
          </span>
        </div>
        <div className='flex items-center gap-2'>
          <button
            aria-label='Switch language'
            onClick={() => setLang((p) => (p === "fr" ? "en" : "fr"))}
            className='rounded-full border cursor-pointer border-white/10 bg-white/5 px-3 py-1 text-sm hover:bg-white/10 transition'
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className='relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-6 md:grid-cols-2 md:py-16'>
        <div className='space-y-6'>
          <div className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80'>
            <span className='h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400' />
            {t("problemKicker")}
          </div>
          <h1 className='text-4xl font-black leading-tight md:text-5xl'>
            {t("tagline")}{" "}
            <span className='bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent'>
              {t("brand")}
            </span>
          </h1>
          <p className='max-w-xl text-white/70'>{t("sub")}</p>
          <p className='max-w-xl text-white/60'>{t("problemLine")}</p>

          <div className='mt-6 flex items-center gap-4 text-sm text-white/60'>
            <div className='flex items-center gap-2'>
              <div className="h-6 w-6 rounded-full bg-[url('https://i.pravatar.cc/40?img=15')] bg-cover" />
              <div className="h-6 w-6 -ml-2 rounded-full bg-[url('https://i.pravatar.cc/40?img=32')] bg-cover ring-2 ring-[#0B1020]" />
              <div className="h-6 w-6 -ml-2 rounded-full bg-[url('https://i.pravatar.cc/40?img=68')] bg-cover ring-2 ring-[#0B1020]" />
            </div>
            <span>{t("trust")}</span>
          </div>
        </div>

        {/* Signup Card */}
        <div className='relative'>
          <div className='absolute inset-0 -m-4 rounded-3xl bg-gradient-to-br from-cyan-400/20 to-teal-400/20 blur-xl' />
          <div className='relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur'>
            <h2 className='mb-4 text-xl font-semibold'>
              {lang === "fr"
                ? "Inscrivez‑vous pour rester informé"
                : "Sign up to stay up to date"}
            </h2>
            <WaitListForm lang={lang} t={t} />
            <p className='mt-3 text-center text-xs text-white/60'>
              {lang === "fr"
                ? "PS : Un guide Next.js + IA vous sera offert quand vous rejoignez la liste d’attente ✨"
                : "PS: Get a free Next.js + AI starter as soon as you join the waitlist ✨"}
            </p>
          </div>
        </div>
      </section>

      {/* Three points */}
      <section className='relative z-10 mx-auto max-w-7xl px-6 pb-24'>
        <h3 className='mb-6 text-2xl font-semibold'>{t("blockTitle")}</h3>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {[
            { t: t("p1t"), d: t("p1d") },
            { t: t("p2t"), d: t("p2d") },
            { t: t("p3t"), d: t("p3d") },
          ].map((item, i) => (
            <div
              key={i}
              className='group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6'
            >
              <div className='absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-400/10 to-teal-400/10 blur-2xl transition group-hover:scale-110' />
              <h4 className='mb-2 text-lg font-semibold text-white'>
                {item.t}
              </h4>
              <p className='text-white/70'>{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className='relative z-10 border-t border-white/10/20 px-6 py-10 text-center text-sm text-white/50'>
        © {new Date().getFullYear()} Ideazura •{" "}
        {lang === "fr"
          ? "Fait avec ❤️ pour les créateurs"
          : "Built with ❤️ for creators"}
      </footer>
    </main>
  );
}
