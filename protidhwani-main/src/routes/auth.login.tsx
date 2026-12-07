import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";

import { AuthCard, FormAlert } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import {
  getErrorMessage,
  isSupabaseConfigured,
  SUPABASE_CONFIG_ERROR,
  supabase,
} from "@/integrations/supabase/client";
import { signInWithUsername } from "@/lib/username-auth";

const searchSchema = z.object({
  redirect: z.string().optional(),
});

export const Route = createFileRoute("/auth/login")({
  ssr: false,
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Login — Protidhwani" },
      {
        name: "description",
        content: "Sign in to Protidhwani to report civic issues, vote and organise your community.",
      },
      { property: "og:title", content: "Login — Protidhwani" },
      {
        property: "og:description",
        content: "Sign in to Protidhwani, the citizen-powered civic network for Bangladesh.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: "/auth/login" });
  const { session, loading: authLoading } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const destination = search.redirect?.startsWith("/") ? search.redirect : "/account";

  useEffect(() => {
    if (!authLoading && session) navigate({ to: destination, replace: true });
  }, [authLoading, session, destination, navigate]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!isSupabaseConfigured) {
      setError(SUPABASE_CONFIG_ERROR);
      return;
    }
    setSubmitting(true);
    try {
      const identifier = username.trim();
      if (identifier.includes("@")) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: identifier,
          password,
        });
        if (signInError) {
          setError(getErrorMessage(signInError));
          return;
        }
      } else {
        const session = await signInWithUsername({ data: { username: identifier, password } });
        const { error: sessionError } = await supabase.auth.setSession(session);
        if (sessionError) {
          setError(getErrorMessage(sessionError));
          return;
        }
      }
      navigate({ to: destination, replace: true });
    } catch (signInError) {
      setError(getErrorMessage(signInError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      ta="மீண்டும் வருக"
      en="Welcome back"
      subtitle={{
        ta: "உங்கள் பயனர்பெயர் மற்றும் கடவுச்சொல்லைப் பயன்படுத்தி உள்நுழையவும்.",
        en: "Sign in with your username and password.",
      }}
    >
      {error ? <FormAlert tone="error" message={error} /> : null}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="username">
            <span lang="ta">பயனர்பெயர்</span>
            <span lang="en">Username</span>
          </Label>
          <Input
            id="username"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1.5"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            <span lang="ta">பயனர்பெயர் அமைக்காத பழைய கணக்குகளுக்கு மின்னஞ்சலை உள்ளிடவும்.</span>
            <span lang="en">For existing accounts without a username, enter your email.</span>
          </p>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="password">
              <span lang="ta">கடவுச்சொல்</span>
              <span lang="en">Password</span>
            </Label>
            <Link
              to="/auth/forgot-password"
              className="text-xs font-medium text-primary hover:underline"
            >
              <span lang="ta">கடவுச்சொல் மறந்துவிட்டதா?</span>
              <span lang="en">Forgot password?</span>
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5"
          />
        </div>
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
          <span lang="ta">உள்நுழைக</span>
          <span lang="en">Log in</span>
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <span lang="ta">கணக்கு இல்லையா?</span> <span lang="en">No account?</span>{" "}
        <Link to="/auth/signup" className="font-semibold text-primary hover:underline">
          <span lang="ta">பதிவு செய்க</span>
          <span lang="en">Sign up</span>
        </Link>
      </p>
    </AuthCard>
  );
}
