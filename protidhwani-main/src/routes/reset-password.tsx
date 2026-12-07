import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import { AuthCard, FormAlert } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage, supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "New password — Protidhwani" },
      { name: "description", content: "Set a new password for your Protidhwani account." },
      { property: "og:title", content: "New password — Protidhwani" },
      { property: "og:description", content: "Choose a new password to secure your account." },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Supabase turns the recovery link hash into a temporary session.
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
      else if (!window.location.hash.includes("type=recovery")) {
        setError("Recovery link is invalid or expired · மீட்டமைப்பு இணைப்பு தவறானது அல்லது காலாவதியானது.");
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match · கடவுச்சொற்கள் பொருந்தவில்லை.");
      return;
    }
    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (updateError) {
      setError(getErrorMessage(updateError));
      return;
    }
    setDone(true);
    setTimeout(() => navigate({ to: "/account", replace: true }), 1200);
  }

  return (
    <AuthCard
      ta="புதிய கடவுச்சொல்லை அமைக்கவும்"
      en="Set a new password"
      subtitle={{
        ta: "குறைந்தது 8 எழுத்துகள் பயன்படுத்தவும்.",
        en: "Use at least 8 characters.",
      }}
    >
      {error ? <FormAlert tone="error" message={error} /> : null}
      {done ? (
        <FormAlert
          tone="success"
          message={
            <>
              <span lang="ta">கடவுச்சொல் புதுப்பிக்கப்பட்டது.</span>
              <span lang="en">Password updated.</span>
            </>
          }
        />
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="password">
            <span lang="ta">புதிய கடவுச்சொல்</span>
            <span lang="en">New password</span>
          </Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <div>
          <Label htmlFor="confirm">
            <span lang="ta">கடவுச்சொல்லை உறுதிப்படுத்தவும்</span>
            <span lang="en">Confirm password</span>
          </Label>
          <Input
            id="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <Button type="submit" disabled={submitting || !ready} className="w-full">
          {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
          <span lang="ta">கடவுச்சொல்லைச் சேமிக்கவும்</span>
          <span lang="en">Save password</span>
        </Button>
      </form>
    </AuthCard>
  );
}
