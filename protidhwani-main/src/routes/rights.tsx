import { createFileRoute } from "@tanstack/react-router";
import { Scale, FileText, MessageSquarePlus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/rights")({
  head: () => ({
    meta: [
      { title: "உரிமைகளும் சட்ட உதவியும் · Rights & Legal Help — Protidhwani" },
      { name: "description", content: "Ask legal questions, report rights violations and follow verified public cases on a civic timeline." },
      { property: "og:title", content: "உரிமைகளும் சட்ட உதவியும் · Rights & Legal Help" },
      { property: "og:description", content: "Community legal help, verified resources and tracked rights cases." },
    ],
  }),
  component: Rights,
});

const timeline = [
  { bn: "புகார் அளிக்கப்பட்டது", en: "Complaint filed", t: "மே 12", state: "done" },
  { bn: "ஆதாரம் சரிபார்க்கப்பட்டது", en: "Evidence verified", t: "மே 14", state: "done" },
  { bn: "சட்ட உதவி நியமிக்கப்பட்டது", en: "Legal aid assigned", t: "மே 18", state: "active" },
  { bn: "விசாரணைக்காகக் காத்திருக்கிறது", en: "Awaiting hearing", t: "—", state: "pending" },
];

function Rights() {
  return (
    <AppShell title={{ bn: "உரிமைகளும் சட்ட உதவியும்", en: "Rights & Legal Help" }}>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { bn: "கேள்வி கேளுங்கள்", en: "Ask a question", icon: MessageSquarePlus },
          { bn: "மீறலைப் புகாரளி", en: "Report violation", icon: Scale },
          { bn: "சட்ட வளங்கள்", en: "Legal resources", icon: FileText },
        ].map((a) => (
          <button
            key={a.en}
            className="flex items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-verified-soft text-verified">
              <a.icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span lang="ta" className="block truncate text-sm font-bold">{a.bn}</span>
              <span lang="en" className="block truncate text-[10px] uppercase tracking-wider text-muted-foreground">{a.en}</span>
            </span>
          </button>
        ))}
      </div>

      <section className="mt-5 rounded-[2rem] border border-border bg-card p-6 shadow-card">
        <h2 lang="ta" className="text-base font-bold">நடைபெறும் வழக்கு · வார்டு 22 வெளியேற்றம்</h2>
        <p lang="en" className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          Open case · Ward 22 eviction
        </p>

        <ol className="mt-5 space-y-0">
          {timeline.map((s, i) => (
            <li key={s.en} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "mt-1 size-3.5 shrink-0 rounded-full border-2",
                    s.state === "done" && "border-primary bg-primary",
                    s.state === "active" && "border-verified bg-verified pulse-ring",
                    s.state === "pending" && "border-border bg-card",
                  )}
                />
                {i < timeline.length - 1 && <span className="my-1 w-px flex-1 bg-border" />}
              </div>
              <div className="pb-6">
                <span lang="ta" className="block text-sm font-bold">{s.bn}</span>
                <span lang="en" className="block text-[10px] uppercase tracking-wider text-muted-foreground">{s.en}</span>
                <span lang="ta" className="mt-1 block text-xs text-muted-foreground">{s.t}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-5 space-y-3">
        {[
          { bn: "கைது செய்யப்படும்போது உங்கள் உரிமைகள்", en: "Your rights during arrest" },
          { bn: "குடியிருப்பாளர் வெளியேற்றச் சட்டம் 2024", en: "Tenant eviction law 2024" },
          { bn: "தகவல் அறியும் உரிமை விண்ணப்பிப்பது எப்படி", en: "How to file an RTI request" },
        ].map((r) => (
          <article
            key={r.en}
            className="rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
          >
            <span className="mb-2 inline-block rounded-full bg-verified-soft px-3 py-1 text-[10px] font-bold text-verified">
              <span lang="ta">சரிபார்க்கப்பட்ட வளங்கள்</span>
            </span>
            <h3 lang="ta" className="text-base font-bold">{r.bn}</h3>
            <p lang="en" className="text-xs font-medium text-muted-foreground">{r.en}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
