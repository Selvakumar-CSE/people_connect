import { createFileRoute } from "@tanstack/react-router";
import { Search, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { PostCard } from "@/components/PostCard";
import { QuickActionsBar } from "@/components/QuickActionsBar";
import { TodosPanel } from "@/components/TodosPanel";
import { posts } from "@/lib/civic";


export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "குடிமக்கள் குரல் · Protidhwani — Civic Network for Tamil Nadu" },
      {
        name: "description",
        content:
          "Report incidents, verify information, request emergency help and protect rights with Protidhwani, a citizen-powered civic network for Tamil Nadu.",
      },
      { property: "og:title", content: "பிரதித்வனி · Protidhwani" },
      {
        property: "og:description",
        content: "A citizen-powered civic network for Tamil Nadu — report, verify, organise, stay safe.",
      },
    ],
  }),
  component: Home,
});


function Home() {
  return (
    <AppShell title={{ bn: "பிரதித்வனி", en: "Protidhwani" }} showSearch={false}>
      <section className="rounded-[2rem] border border-border bg-card p-6 shadow-card">
        <p lang="ta" className="text-2xl font-bold tracking-tight">
          இனிய காலை, குடிமகன்
        </p>
        <p lang="en" className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Good morning, citizen
        </p>

        <label className="mt-5 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 focus-within:border-primary/50">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            placeholder="பகுதி, சம்பவம் அல்லது வாகனம் தேடுங்கள் · Search"
            lang="ta"
          />
        </label>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { bn: "இன்றைய புகார்கள்", en: "Reports today", v: "1,248" },
            { bn: "சரிபார்க்கப்பட்டது", en: "Verified", v: "89%" },
            { bn: "செயலில் உள்ள எச்சரிக்கைகள்", en: "Active alerts", v: "17" },
          ].map((s) => (
            <div key={s.en} className="rounded-2xl bg-surface px-3 py-3 text-center">
              <span lang="ta" className="block text-lg font-bold text-primary tabular-nums">
                {s.v}
              </span>
              <span lang="ta" className="block text-[11px] font-semibold">{s.bn}</span>
              <span lang="en" className="block text-[9px] uppercase tracking-wider text-muted-foreground">
                {s.en}
              </span>
            </div>
          ))}
        </div>
      </section>

      <QuickActionsBar />

      <div className="mt-6">
        <TodosPanel compact />
      </div>

      <section className="mt-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <div className="min-w-0">
            <h2 lang="ta" className="text-base font-bold">சமூகப் பதிவுகள்</h2>
            <p lang="en" className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Community Feed
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-primary">
            <TrendingUp className="size-3.5" />
            <span lang="ta">நேரலை</span>
          </span>
        </div>

        <div className="mt-4 space-y-4">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </AppShell>
  );
}
