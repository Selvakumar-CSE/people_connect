import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "எங்கள் நோக்கம் · Our Mission — Protidhwani" },
      {
        name: "description",
        content:
          "Protidhwani is an independent, citizen-powered civic network for Bangladesh. Read our mission, values and how the platform is built.",
      },
      { property: "og:title", content: "எங்கள் நோக்கம் · Our Mission — Protidhwani" },
      {
        property: "og:description",
        content: "Why Protidhwani exists: verified civic information, safety and collective action for Bangladesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    bn: "உண்மை",
    en: "Truth",
    d: "ஒவ்வொரு புகாரும் சரிபார்க்கப்படுகிறது — every report is checked by community editors before it is marked verified.",
    icon: ShieldCheck,
  },
  {
    bn: "தைரியம்",
    en: "Courage",
    d: "குடிமக்களின் குரல் பாதுகாக்கப்படுகிறது — citizens can report anonymously and still be heard.",
    icon: Compass,
  },
  {
    bn: "ஒற்றுமை",
    en: "Solidarity",
    d: "பகுதி அடிப்படையிலான ஒருங்கிணைப்பு — neighbourhoods organise, respond and help each other in real time.",
    icon: HeartHandshake,
  },
  {
    bn: "உள்ளடக்கம்",
    en: "Inclusion",
    d: "தமிழுக்கு முன்னுரிமை — Tamil-first design so the platform works for everyone, everywhere.",
    icon: Users,
  },
];

function AboutPage() {
  return (
    <AppShell title={{ bn: "எங்கள் நோக்கம்", en: "Our Mission" }} showBack>
      <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <p lang="ta" className="bn text-2xl font-bold leading-snug">
          பிரதித்வனி — குடிமக்களின் குரல், சரிபார்க்கப்பட்ட தகவல், கூட்டு நடவடிக்கை.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Protidhwani (பிரதித்வனி, “echo”) is an independent, citizen-powered civic network for
          Bangladesh. We help people discuss local issues, report incidents, verify information,
          request emergency help, protect their rights and organise their communities — all in one
          place, in Tamil first.
        </p>
      </section>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {values.map((v) => (
          <div key={v.en} className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <span className="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary">
              <v.icon className="size-5" />
            </span>
            <h2 className="mt-4 text-lg font-bold">
              <span lang="ta" className="bn">
                {v.bn}
              </span>{" "}
              <span className="text-muted-foreground">{v.en}</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </div>

      <section className="mt-4 rounded-3xl border border-border bg-card p-6 shadow-card">
        <h2 className="text-lg font-bold">
          <span lang="ta" className="bn">
            இது எவ்வாறு செயல்படுகிறது
          </span>{" "}
          <span className="text-muted-foreground">How it works</span>
        </h2>
        <ol className="mt-3 space-y-3 text-sm text-muted-foreground">
          <li>
            <span className="font-semibold text-foreground">௧. புகார் — Report.</span> Citizens post
            incidents, complaints and questions from their own area.
          </li>
          <li>
            <span className="font-semibold text-foreground">௨. சரிபார்ப்பு — Verify.</span> Volunteer
            editors cross-check evidence and label each item verified, disputed or unverified.
          </li>
          <li>
            <span className="font-semibold text-foreground">௩. நடவடிக்கை — Act.</span> Communities
            respond: SOS alerts, blood requests, legal help, organised follow-up.
          </li>
        </ol>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to="/contact"
            className="rounded-2xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
          >
            தொடர்புகொள்ளுங்கள் · Contact us
          </Link>
          <Link
            to="/editors"
            className="rounded-2xl border border-border px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95"
          >
            சமூகத் தொகுப்பாளர்கள் · Editors
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
