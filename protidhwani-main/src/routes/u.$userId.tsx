import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Check, Loader2, MapPin, MessageCircle, UserMinus, UserPlus, X } from "lucide-react";
import { toast } from "sonner";

import { AppShell } from "@/components/AppShell";
import { Avatar } from "@/components/social/PersonRow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/integrations/supabase/client";
import { getPerson, sendMessage } from "@/services/messages";
import {
  findLink,
  personName,
  removeLink,
  respondToRequest,
  sendFriendRequest,
  stateFor,
} from "@/services/social";

export const Route = createFileRoute("/u/$userId")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "குடிமக்கள் சுயவிவரம் · Citizen profile — Protidhwani" },
      {
        name: "description",
        content:
          "View a Protidhwani citizen profile, send a friend request and start a private message.",
      },
      { property: "og:title", content: "குடிமக்கள் சுயவிவரம் · Citizen profile — Protidhwani" },
      {
        property: "og:description",
        content: "Connect with neighbours on the Protidhwani civic network.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PersonProfile,
});

function PersonProfile() {
  const { userId } = Route.useParams();
  const { user } = useAuth();
  const meId = user?.id ?? "demo-me";
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const personQuery = useQuery({
    queryKey: ["person", userId],
    queryFn: () => getPerson(userId),
    retry: false,
  });

  const linkQuery = useQuery({
    queryKey: ["person-link", meId, userId],
    queryFn: () => findLink(meId, userId),
    enabled: Boolean(meId) && meId !== userId,
    retry: false,
  });

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["person-link", meId, userId] });
    void queryClient.invalidateQueries({ queryKey: ["social-graph", meId] });
  };

  const addMutation = useMutation({
    mutationFn: () => sendFriendRequest(meId, userId),
    onSuccess: () => {
      toast.success("நண்பர் கோரிக்கை அனுப்பப்பட்டது · Friend request sent");
      invalidate();
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const respondMutation = useMutation({
    mutationFn: (status: "accepted" | "declined") =>
      respondToRequest(linkQuery.data!.id, status, meId),
    onSuccess: (_d, status) => {
      toast.success(
        status === "accepted" ? "நண்பராகச் சேர்க்கப்பட்டார் · Friend added" : "கோரிக்கை நிராகரிக்கப்பட்டது · Declined",
      );
      invalidate();
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState("");

  const messageMutation = useMutation({
    mutationFn: (body: string) => sendMessage(meId, userId, body),
    onSuccess: () => {
      setComposerOpen(false);
      setDraft("");
      void queryClient.invalidateQueries({ queryKey: ["dm-threads", meId] });
      void queryClient.invalidateQueries({ queryKey: ["dm-conversation", meId, userId] });
      toast.success("செய்தி அனுப்பப்பட்டது · Message sent");
      // Facebook-style: land straight in the conversation view.
      void navigate({ to: "/messages", search: { peer: userId } });
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const removeMutation = useMutation({
    mutationFn: () => removeLink(linkQuery.data!.id, meId),
    onSuccess: () => {
      toast.success("இணைப்பு நீக்கப்பட்டது · Connection removed");
      invalidate();
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const person = personQuery.data ?? null;
  const name = personName(person);
  const state = stateFor(linkQuery.data ?? null, meId);
  const isMe = meId === userId;
  const busy = addMutation.isPending || respondMutation.isPending || removeMutation.isPending;

  return (
    <AppShell
      title={{ bn: name.bn, en: name.en }}
      subtitle="Citizen profile"
      showBack
      showSearch={false}
      hideComposer
    >
      {personQuery.isLoading ? (
        <p className="flex items-center gap-2 py-16 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> ஏற்றுகிறது · Loading…
        </p>
      ) : !person ? (
        <div className="rounded-[2rem] border border-dashed border-border p-10 text-center">
          <p lang="ta" className="font-semibold">
            இந்தக் குடிமகனைக் கண்டறிய முடியவில்லை
          </p>
          <p lang="en" className="mt-1 text-xs text-muted-foreground">
            This citizen profile is not available.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <section className="rounded-[2rem] border border-border bg-card p-6 text-center shadow-card">
            <div className="flex justify-center">
              <Avatar person={person} size={88} />
            </div>
            <h2 lang="ta" className="mt-4 text-xl font-bold">
              {name.bn}
            </h2>
            <p lang="en" className="text-sm text-muted-foreground">
              {name.en}
              {person.username ? ` · @${person.username}` : ""}
            </p>
            {person.district ? (
              <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-primary">
                <MapPin className="size-3" /> {person.district}
              </p>
            ) : null}

            {isMe ? (
              <div className="mt-5">
                <Button asChild variant="secondary">
                  <Link to="/profile">எனது சுயவிவரம் · Edit my profile</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {state === "friends" ? (
                  <>
                    <Button onClick={() => setComposerOpen(true)}>
                      <MessageCircle className="size-4" /> செய்தி Message
                    </Button>
                    <Button
                      variant="ghost"
                      disabled={busy}
                      onClick={() => removeMutation.mutate()}
                    >
                      <UserMinus className="size-4" /> நண்பரை நீக்கு Unfriend
                    </Button>
                  </>
                ) : state === "incoming" ? (
                  <>
                    <Button disabled={busy} onClick={() => respondMutation.mutate("accepted")}>
                      <Check className="size-4" /> ஏற்றுக்கொள் Accept
                    </Button>
                    <Button
                      variant="ghost"
                      disabled={busy}
                      onClick={() => respondMutation.mutate("declined")}
                    >
                      <X className="size-4" /> நிராகரி Decline
                    </Button>
                  </>
                ) : state === "outgoing" ? (
                  <Button variant="secondary" disabled={busy} onClick={() => removeMutation.mutate()}>
                    காத்திருக்கிறது Pending · ரத்து செய் Cancel
                  </Button>
                ) : (
                  <>
                    <Button disabled={busy || !meId} onClick={() => addMutation.mutate()}>
                      <UserPlus className="size-4" /> நண்பராகச் சேர் Add friend
                    </Button>
                    <Button variant="secondary" onClick={() => setComposerOpen(true)}>
                      <MessageCircle className="size-4" /> செய்தி Message
                    </Button>
                  </>
                )}
              </div>
            )}
          </section>

          <section className="rounded-[2rem] border border-border bg-card p-5 shadow-card">
            <h3 lang="ta" className="text-sm font-bold">
              குடிமக்கள் தொடர்புகள்
            </h3>
            <p lang="en" className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Civic connection
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              <span lang="ta">
                நண்பர்களான பிறகு நேரடியாகச் செய்தி அனுப்பவும், பகுதி புகார்களைப் பகிரவும் முடியும்.
              </span>{" "}
              <span lang="en">
                Once connected you can send direct messages and share area reports.
              </span>
            </p>
            <div className="mt-4 flex gap-2">
              <Button asChild size="sm" variant="secondary">
                <Link to="/friends">நண்பர்கள் Friends</Link>
              </Button>
              <Button asChild size="sm" variant="secondary">
                <Link to="/messages" search={{}}>
                  செய்திகள் Messages
                </Link>
              </Button>
            </div>
          </section>

          {composerOpen ? (
            <div
              className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-0 backdrop-blur-sm sm:items-center sm:p-6"
              role="dialog"
              aria-modal="true"
              onClick={() => setComposerOpen(false)}
            >
              <div
                className="w-full max-w-md rounded-t-[2rem] border border-border bg-card p-5 shadow-lift sm:rounded-[2rem]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3">
                  <Avatar person={person} size={44} />
                  <div className="min-w-0">
                    <p lang="ta" className="truncate text-sm font-bold">
                      {name.bn}
                    </p>
                    <p lang="en" className="truncate text-[11px] uppercase tracking-wider text-muted-foreground">
                      {name.en}
                    </p>
                  </div>
                </div>
                <Textarea
                  autoFocus
                  rows={4}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="செய்தியை எழுதுங்கள் · Write a message…"
                  className="mt-4"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && draft.trim()) {
                      e.preventDefault();
                      messageMutation.mutate(draft);
                    }
                  }}
                />
                <div className="mt-4 flex justify-end gap-2">
                  <Button variant="ghost" onClick={() => setComposerOpen(false)}>
                    ரத்து செய் Cancel
                  </Button>
                  <Button
                    disabled={!draft.trim() || messageMutation.isPending}
                    onClick={() => messageMutation.mutate(draft)}
                  >
                    {messageMutation.isPending ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <MessageCircle className="size-4" />
                    )}
                    அனுப்பு Send
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </AppShell>
  );
}
