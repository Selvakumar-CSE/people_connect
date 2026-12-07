import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  ChevronRight,
  Loader2,
  LogIn,
  LogOut,
  Pencil,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage, supabase } from "@/integrations/supabase/client";
import { isValidUsername, normalizeUsername } from "@/lib/username";
import { listPosts } from "@/services/community";
import { getProfile, getProfileStats, uploadAvatar, upsertProfile } from "@/services/profiles";
import { toBnNumber } from "@/utils/bn";

export const Route = createFileRoute("/profile")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "சுயவிவரம் · Profile — Protidhwani" },
      {
        name: "description",
        content:
          "Your civic profile: contributions, verification level and tracked reports on Protidhwani.",
      },
      { property: "og:title", content: "சுயவிவரம் · Profile — Protidhwani" },
      {
        property: "og:description",
        content: "Civic contributions, verification level and tracked reports.",
      },
    ],
  }),
  component: Profile,
});

function initials(name: string) {
  return name.trim().slice(0, 2) || "சு";
}

function Profile() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const userId = user?.id ?? "";

  const profileQuery = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => getProfile(userId),
    enabled: Boolean(userId),
  });
  const statsQuery = useQuery({
    queryKey: ["profile-stats", userId],
    queryFn: () => getProfileStats(userId),
    enabled: Boolean(userId),
  });
  const myPostsQuery = useQuery({
    queryKey: ["my-posts", userId],
    queryFn: () => listPosts({ mine: userId, sort: "recent" }),
    enabled: Boolean(userId),
  });

  const [editing, setEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    full_name_bn: "",
    full_name: "",
    username: "",
    phone: "",
    district: "",
    bio: "",
    avatar_url: "",
  });

  useEffect(() => {
    const p = profileQuery.data;
    if (!p) return;
    setForm({
      full_name_bn: p.full_name_bn ?? "",
      full_name: p.full_name ?? "",
      username: p.username ?? "",
      phone: p.phone ?? "",
      district: p.district ?? "",
      bio: p.bio ?? "",
      avatar_url: p.avatar_url ?? "",
    });
  }, [profileQuery.data]);

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  const saveMutation = useMutation({
    mutationFn: () => {
      const username = normalizeUsername(form.username);
      if (username && !isValidUsername(username)) {
        throw new Error(
          "Username must be 3–30 characters using letters, numbers, dots, underscores or hyphens · பயனர்பெயர் 3–30 எழுத்துகள் இருக்க வேண்டும்.",
        );
      }
      return upsertProfile(userId, {
        full_name_bn: form.full_name_bn.trim() || null,
        full_name: form.full_name.trim() || null,
        username: username || null,
        phone: form.phone.trim() || null,
        district: form.district.trim() || null,
        bio: form.bio.trim() || null,
        avatar_url: form.avatar_url || null,
      });
    },
    onSuccess: () => {
      toast.success("சுயவிவரம் சேமிக்கப்பட்டது · Profile saved");
      setEditing(false);
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  async function runUpload(file: File) {
    setUploading(true);
    setUploadPct(0);
    setUploadError(null);
    try {
      const url = await uploadAvatar(userId, file, setUploadPct);
      await upsertProfile(userId, { avatar_url: url });
      setForm((prev) => ({ ...prev, avatar_url: url }));
      setPendingFile(null);
      await queryClient.invalidateQueries({ queryKey: ["profile", userId] });
      toast.success("புகைப்படம் பதிவேற்றப்பட்டது · Photo uploaded");
    } catch (error) {
      const message = getErrorMessage(error);
      const friendly = /bucket not found/i.test(message)
        ? "புகைப்படச் சேமிப்பிடம் இன்னும் அமைக்கப்படவில்லை · Image storage is not set up yet"
        : /row-level security|unauthorized|jwt/i.test(message)
          ? "அனுமதி இல்லை · Permission denied — sign in again and retry"
          : message;
      setUploadError(friendly);
      toast.error(`${friendly} · மீண்டும் முயற்சிக்கவும் · Tap retry`);
    } finally {
      setUploading(false);
    }
  }

  async function handleAvatar(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !userId) return;
    if (!file.type.startsWith("image/")) {
      toast.error("படக் கோப்புகளை மட்டும் தேர்ந்தெடுக்கவும் · Only image files are allowed");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("படம் 5 எம்பிக்குக் குறைவாக இருக்க வேண்டும் · Image must be under 5 MB");
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(file));
    setPendingFile(file);
    await runUpload(file);
  }

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    toast.success("வெளியேறிவிட்டீர்கள் · Signed out");
    navigate({ to: "/", replace: true });
  }

  if (authLoading) {
    return (
      <AppShell title={{ bn: "சுயவிவரம்", en: "Profile" }} showSearch={false} hideComposer>
        <div className="flex items-center gap-2 py-16 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> ஏற்றுகிறது · Loading…
        </div>
      </AppShell>
    );
  }

  if (!user) {
    return (
      <AppShell title={{ bn: "சுயவிவரம்", en: "Profile" }} showSearch={false} hideComposer>
        <section className="rounded-[2rem] border border-border bg-card p-8 text-center shadow-card">
          <span className="mx-auto grid size-14 place-items-center rounded-3xl bg-brand-soft text-primary">
            <LogIn className="size-6" />
          </span>
          <h2 lang="ta" className="mt-4 text-lg font-bold">
            உங்கள் சுயவிவரத்தைப் பார்க்க உள்நுழைக
          </h2>
          <p lang="en" className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Sign in to view your civic profile
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/auth/login" search={{ redirect: "/profile" }}>
                <span lang="ta">உள்நுழை</span> <span className="opacity-70">Login</span>
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/auth/signup">
                <span lang="ta">பதிவு செய்</span> <span className="opacity-70">Sign up</span>
              </Link>
            </Button>
          </div>
        </section>
      </AppShell>
    );
  }

  const profile = profileQuery.data;
  const nameBn = profile?.full_name_bn?.trim() || profile?.username?.trim() || "குடிமகன்";
  const nameEn = profile?.full_name?.trim() || user.email || "Citizen";
  const stats = statsQuery.data;
  const verified = (stats?.posts ?? 0) + (stats?.complaints ?? 0) >= 3;

  return (
    <AppShell
      title={{ bn: "சுயவிவரம்", en: "Profile" }}
      subtitle={profile?.district ?? undefined}
      showSearch={false}
      hideComposer
    >
      <section className="rounded-[2rem] border border-border bg-card p-6 shadow-card">
        <div className="flex items-start gap-4">
          <label className="relative grid size-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-3xl bg-brand-soft text-xl font-bold text-primary">
            {(preview ?? form.avatar_url) ? (
              <img
                src={preview ?? form.avatar_url}
                alt={`${nameEn} avatar`}
                className={`size-full object-cover transition-opacity ${uploading ? "opacity-60" : ""}`}
                loading="lazy"
              />
            ) : (
              <span lang="ta">{initials(nameBn)}</span>
            )}
            {uploading && (
              <span className="absolute inset-0 grid place-items-center bg-foreground/45 text-[10px] font-bold text-background">
                {uploadPct}%
              </span>
            )}
            <span className="absolute inset-x-0 bottom-0 grid h-5 place-items-center bg-foreground/60 text-background">
              {uploading ? (
                <Loader2 className="size-3 animate-spin" />
              ) : (
                <Upload className="size-3" />
              )}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatar}
              disabled={uploading}
              aria-label="சுயவிவரப் படத்தைப் பதிவேற்று · Upload avatar"
            />
          </label>

          <div className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <span lang="ta" className="truncate text-lg font-bold">
                {nameBn}
              </span>
              {verified && <BadgeCheck className="size-5 shrink-0 text-verified" />}
            </span>
            <span
              lang="en"
              className="block truncate text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {nameEn}
              {profile?.district ? ` · ${profile.district}` : ""}
            </span>
            {profile?.bio ? (
              <p lang="ta" className="mt-2 text-sm text-muted-foreground">
                {profile.bio}
              </p>
            ) : null}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setEditing((v) => !v)}
            className="shrink-0"
          >
            <Pencil className="size-4" />
            <span lang="ta">திருத்து</span>
          </Button>
        </div>

        {uploading && (
          <div className="mt-4">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-200"
                style={{ width: `${uploadPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              <span lang="ta">படம் பதிவேற்றப்படுகிறது…</span>{" "}
              <span lang="en" className="uppercase tracking-wider">
                Uploading {uploadPct}%
              </span>
            </p>
          </div>
        )}

        {!uploading && uploadError && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-emergency/30 bg-emergency-soft px-4 py-3">
            <p className="min-w-0 flex-1 text-xs font-semibold text-emergency">{uploadError}</p>
            {pendingFile && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => pendingFile && runUpload(pendingFile)}
              >
                <span lang="ta">மீண்டும் முயற்சி</span> <span className="opacity-70">Retry</span>
              </Button>
            )}
          </div>
        )}

        <div className="mt-5 flex items-center gap-2 rounded-2xl bg-verified-soft px-4 py-3">
          <ShieldCheck className="size-4 shrink-0 text-verified" />
          <span>
            <span lang="ta" className="block text-xs font-bold text-verified">
              {verified ? "சரிபார்க்கப்பட்ட குடிமகன்" : "புதிய குடிமகன்"} · நிலை{" "}
              {toBnNumber(verified ? 2 : 1)}
            </span>
            <span lang="en" className="block text-[10px] uppercase tracking-wider text-verified/70">
              {verified ? "Verified citizen" : "New citizen"} · Level {verified ? 2 : 1}
            </span>
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { bn: "பதிவுகள்", en: "Posts", v: stats?.posts },
            { bn: "புகார்கள்", en: "Reports", v: stats?.complaints },
            { bn: "ஆதரவு", en: "Support given", v: stats?.supports },
            { bn: "கருத்துகள்", en: "Comments", v: stats?.comments },
          ].map((s) => (
            <div key={s.en} className="rounded-2xl bg-surface px-3 py-3 text-center">
              <span lang="ta" className="block text-lg font-bold text-primary">
                {statsQuery.isLoading ? "…" : toBnNumber(s.v ?? 0)}
              </span>
              <span lang="ta" className="block text-[11px] font-semibold">
                {s.bn}
              </span>
              <span
                lang="en"
                className="block text-[9px] uppercase tracking-wider text-muted-foreground"
              >
                {s.en}
              </span>
            </div>
          ))}
        </div>
      </section>

      {editing && (
        <form
          className="mt-5 space-y-4 rounded-[2rem] border border-border bg-card p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="p_name_bn">
                <span lang="ta">பெயர் (தமிழ்)</span>{" "}
                <span className="text-muted-foreground">Name (Tamil)</span>
              </Label>
              <Input
                id="p_name_bn"
                lang="ta"
                value={form.full_name_bn}
                onChange={(e) => setForm({ ...form, full_name_bn: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="p_name">
                <span lang="ta">பெயர் (ஆங்கிலம்)</span>{" "}
                <span className="text-muted-foreground">Name (English)</span>
              </Label>
              <Input
                id="p_name"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="p_username">
                <span lang="ta">பயனர்பெயர்</span>{" "}
                <span className="text-muted-foreground">Username</span>
              </Label>
              <Input
                id="p_username"
                autoComplete="username"
                autoCapitalize="none"
                minLength={3}
                maxLength={30}
                pattern="[a-zA-Z0-9._-]{3,30}"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="p_district">
                <span lang="ta">மாவட்டம்</span>{" "}
                <span className="text-muted-foreground">District</span>
              </Label>
              <Input
                id="p_district"
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="p_phone">
                <span lang="ta">கைபேசி எண்</span>{" "}
                <span className="text-muted-foreground">Phone</span>
              </Label>
              <Input
                id="p_phone"
                type="tel"
                inputMode="tel"
                placeholder="01XXXXXXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5"
              />
            </div>

            <div className="sm:col-span-2">
              <Label htmlFor="p_bio">
                <span lang="ta">சுய அறிமுகம்</span>{" "}
                <span className="text-muted-foreground">Bio</span>
              </Label>
              <Textarea
                id="p_bio"
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="mt-1.5"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              <span lang="ta">சேமி</span> <span className="opacity-70">Save</span>
            </Button>
            <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
              <span lang="ta">ரத்து செய்</span> <span className="opacity-70">Cancel</span>
            </Button>
          </div>
        </form>
      )}

      <section className="mt-5 rounded-[2rem] border border-border bg-card p-6 shadow-card">
        <h2 className="flex items-baseline gap-2">
          <span lang="ta" className="text-base font-bold">
            எனது பதிவுகள்
          </span>
          <span lang="en" className="text-[10px] uppercase tracking-wider text-muted-foreground">
            My posts
          </span>
        </h2>
        {myPostsQuery.isLoading ? (
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" /> ஏற்றுகிறது · Loading…
          </p>
        ) : (myPostsQuery.data?.length ?? 0) === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            <span lang="ta">இதுவரை பதிவுகள் இல்லை.</span>{" "}
            <Link
              to="/community"
              search={{ post: undefined }}
              className="font-semibold text-primary hover:underline"
            >
              உங்கள் முதல் பதிவை உருவாக்குங்கள் · Create your first post
            </Link>
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {myPostsQuery.data!.slice(0, 6).map((post) => (
              <li key={post.id}>
                <Link
                  to="/community"
                  search={{ post: post.id }}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-surface px-4 py-3 transition-colors hover:bg-secondary"
                >
                  <span className="min-w-0">
                    <span lang="ta" className="block truncate text-sm font-semibold">
                      {post.title}
                    </span>
                    <span
                      lang="en"
                      className="block truncate text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      {toBnNumber(post.support_count)} support · {toBnNumber(post.comment_count)}{" "}
                      comments
                    </span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-5 overflow-hidden rounded-[2rem] border border-border bg-card shadow-card">
        {(
          [
            { bn: "நண்பர்கள் மற்றும் கோரிக்கைகள்", en: "Friends & requests", to: "/friends" },
            { bn: "செய்திகள்", en: "Messages", to: "/messages" },
            { bn: "எனது புகார்கள்", en: "My reports", to: "/complaints" },
            { bn: "கணக்கு அமைப்புகள்", en: "Account settings", to: "/account" },
            { bn: "அவசரத் தொடர்புகள்", en: "Emergency contacts", to: "/emergency" },
            { bn: "உரிமைகள் வழிகாட்டி", en: "Rights guide", to: "/rights" },
            { bn: "பாதுகாப்பு வரைபடம்", en: "Safety map", to: "/map" },
          ] as const
        ).map((r) => (
          <Link
            key={r.en}
            to={r.to}
            className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-5 py-4 text-left transition-colors last:border-0 hover:bg-secondary"
          >
            <span className="min-w-0">
              <span lang="ta" className="block truncate text-sm font-semibold">
                {r.bn}
              </span>
              <span
                lang="en"
                className="block truncate text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                {r.en}
              </span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </section>

      <Button variant="outline" className="mt-5 w-full" onClick={handleSignOut}>
        <LogOut className="size-4" />
        <span lang="ta">வெளியேறு</span> <span className="opacity-70">Sign out</span>
      </Button>
    </AppShell>
  );
}
