import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useState } from "react";

import { AuthCard, FormAlert } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getErrorMessage,
  isSupabaseConfigured,
  SUPABASE_CONFIG_ERROR,
  supabase,
} from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth/forgot-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Reset password — Protidhwani" },
      {
        name: "description",
        content: "Request a password reset link for your Protidhwani civic account.",
      },
      { property: "og:title", content: "Reset password — Protidhwani" },
      { property: "og:description", content: "Recover access to your Protidhwani account." },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!isSupabaseConfigured) {
      setError(SUPABASE_CONFIG_ERROR);
      return;
    }
    setSubmitting(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setSubmitting(false);
    if (resetError) {
      setError(getErrorMessage(resetError));
      return;
    }
    setSent(true);
  }

  return (
    <AuthCard
      ta="கடவுச்சொல்லை மறந்துவிட்டீர்களா?"
      en="Forgot your password?"
      subtitle={{
        ta: "கடவுச்சொல் மீட்டமைப்பு இணைப்பு உங்கள் மின்னஞ்சலுக்கு அனுப்பப்படும்.",
        en: "A password reset link will be sent to your email.",
      }}
    >
      {error ? <FormAlert tone="error" message={error} /> : null}
      {sent ? (
        <FormAlert
          tone="success"
          message={
            <>
              <span lang="ta">மின்னஞ்சல் கணக்கில் இருந்தால், மீட்டமைப்பு இணைப்பு அனுப்பப்படும்.</span>
              <span lang="en">If that email exists, a reset link is on its way.</span>
            </>
          }
        />
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email">
            <span lang="ta">மின்னஞ்சல்</span>
            <span lang="en">Email</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
          <span lang="ta">மீட்டமைப்பு இணைப்பை அனுப்பவும்</span>
          <span lang="en">Send reset link</span>
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link to="/auth/login" className="font-semibold text-primary hover:underline">
          <span lang="ta">உள்நுழைவுக்குத் திரும்பு</span>
          <span lang="en">Back to login</span>
        </Link>
      </p>
    </AuthCard>
  );
}
