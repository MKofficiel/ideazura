"use client";
import { useState } from "react";

export default function WaitListForm({
  lang = "en",
  t,
}: {
  lang?: "fr" | "en";
  t: (k: string) => string;
}) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    const form = new FormData(e.currentTarget);
    const firstName = String(form.get("firstName") || "").trim();
    const email = String(form.get("email") || "").trim();

    try {
      const res = await fetch("https://app.router.so/api/endpoints/rav7q1ze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization":
            "Bearer 8071cc3103a8f41fedf7f2b6553c404176c0aa0ecf4807e5d626f39470e0b1e5",
        },
        body: JSON.stringify({
          email,
          "first name": firstName,
        }),
      });

      if (res.ok) {
        setMsg(lang === "fr" ? "Merci ! Vous êtes bien inscrit." : "Thanks! You’re in.");
        (e.currentTarget as HTMLFormElement).reset();
      } else {
        setMsg(lang === "fr" ? "Erreur lors de l’envoi." : "Something went wrong.");
      }
    } catch (err) {
      setMsg(lang === "fr" ? "Impossible de joindre le serveur." : "Cannot reach server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" id="waitlist">
      <div>
        <label htmlFor="firstName" className="mb-1 block text-sm text-white/70">
          {t("firstName")}
        </label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          required
          className="w-full rounded-xl border border-white/10 bg-[#0C152A] px-4 py-3 text-white placeholder-white/40 focus:border-cyan-400/60"
          placeholder={lang === "fr" ? "Jean" : "John"}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm text-white/70">
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-white/10 bg-[#0C152A] px-4 py-3 text-white placeholder-white/40 focus:border-cyan-400/60"
          placeholder="john@doe.com"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-3 font-semibold text-[#081120] shadow-lg hover:opacity-90 transition"
      >
        {loading ? (lang === "fr" ? "Envoi…" : "Sending…") : t("cta")}
      </button>

      {msg && <p className="text-sm text-white/80">{msg}</p>}
    </form>
  );
}
