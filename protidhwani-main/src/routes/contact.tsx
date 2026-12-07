import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

export const CONTACT_EMAIL = "ragibkuet@gmail.com";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "தொடர்பு · Contact — Protidhwani" },
      {
        name: "description",
        content:
          "Contact the Protidhwani team at ragibkuet@gmail.com for press, partnerships, editor applications, abuse reports and product feedback.",
      },
      { property: "og:title", content: "தொடர்பு · Contact — Protidhwani" },
      {
        property: "og:description",
        content: "Reach the Protidhwani civic network team by email at ragibkuet@gmail.com.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const topics = [
  { bn: "பொதுவான விசாரணை", en: "General enquiry", subject: "Protidhwani enquiry" },
  { bn: "செய்தி மற்றும் ஊடகம்", en: "Press & media", subject: "Protidhwani press enquiry" },
  { bn: "கூட்டாண்மை", en: "Partnerships", subject: "Protidhwani partnership" },
  { bn: "தவறான பயன்பாட்டைப் புகாரளி", en: "Report abuse", subject: "Protidhwani abuse report" },
];

function ContactPage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      /* clipboard unavailable — the address is visible on screen */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <AppShell title={{ bn: "தொடர்பு", en: "Contact" }} showBack>
      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Mail className="size-5" />
        </span>
        <h2 className="mt-4 text-lg font-bold">
          <span lang="ta" className="bn">
            மின்னஞ்சல் அனுப்புங்கள்
          </span>{" "}
          <span className="text-muted-foreground">Email us</span>
        </h2>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          data-testid="contact-email"
          className="mt-2 block break-all text-xl font-bold tracking-tight text-primary underline-offset-4 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="mt-2 text-sm text-muted-foreground">
          பொதுவாக 24–48 மணி நேரத்திற்குள் பதிலளிப்போம் — we usually reply within 24–48 hours.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
          >
            <Mail className="size-4" /> மின்னஞ்சல் எழுதுங்கள் · Write an email
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-2xl border border-border px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95"
          >
            {copied ? <Check className="size-4 text-verified" /> : <Copy className="size-4" />}
            {copied ? "நகலெடுக்கப்பட்டது · Copied" : "முகவரியை நகலெடு · Copy address"}
          </button>
        </div>
      </section>

      <section className="mt-4">
        <h2 className="px-1 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          தலைப்பின்படி · By topic
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {topics.map((t) => (
            <a
              key={t.en}
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.subject)}`}
              className="rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
            >
              <div className="text-base font-bold">
                <span lang="ta" className="bn">
                  {t.bn}
                </span>{" "}
                <span className="text-muted-foreground">{t.en}</span>
              </div>
              <div className="mt-1 break-all text-xs text-primary">{CONTACT_EMAIL}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-3xl border border-border bg-card p-6 shadow-card">
        <h2 className="text-lg font-bold">
          <span lang="ta" className="bn">
            பிற வழிகள்
          </span>{" "}
          <span className="text-muted-foreground">Other ways to reach us</span>
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Link
            to="/messages"
            search={{}}
            className="flex items-center gap-3 rounded-2xl border border-border p-4 text-left transition-transform active:scale-95"
          >
            <span className="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary">
              <MessageCircle className="size-5" />
            </span>
            <span className="text-sm">
              <span lang="ta" className="bn block font-semibold">
                செயலிக்குள் செய்தி
              </span>
              <span className="text-muted-foreground">In-app messages</span>
            </span>
          </Link>
          <a
            href="tel:999"
            className="flex items-center gap-3 rounded-2xl border border-emergency/30 bg-emergency-soft p-4 text-left transition-transform active:scale-95"
          >
            <span className="grid size-10 place-items-center rounded-2xl bg-emergency/10 text-emergency">
              <Phone className="size-5" />
            </span>
            <span className="text-sm">
              <span lang="ta" className="bn block font-semibold">
                அவசரம் — 999
              </span>
              <span className="text-muted-foreground">Emergency hotline 999</span>
            </span>
          </a>
        </div>
      </section>
    </AppShell>
  );
}
