import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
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
import { isValidUsername, normalizeUsername } from "@/lib/username";

export const Route = createFileRoute("/auth/signup")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign up — Protidhwani" },
      {
        name: "description",
        content:
          "Create a Protidhwani account to report incidents and organise with your community.",
      },
      { property: "og:title", content: "Sign up — Protidhwani" },
      {
        property: "og:description",
        content: "Join the citizen-powered civic network for Bangladesh.",
      },
    ],
  }),
  component: SignUpPage,
});

function SignUpPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match · கடவுச்சொற்கள் பொருந்தவில்லை.");
      return;
    }
    const normalizedUsername = normalizeUsername(username);
    if (!isValidUsername(normalizedUsername)) {
      setError(
        "Username must be 3–30 characters using letters, numbers, dots, underscores or hyphens · பயனர்பெயர் 3–30 எழுத்துகள் இருக்க வேண்டும்.",
      );
      return;
    }
    if (!isSupabaseConfigured) {
      setError(SUPABASE_CONFIG_ERROR);
      return;
    }
    setSubmitting(true);
    try {
      const { data: existingUser, error: usernameCheckError } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", normalizedUsername)
        .maybeSingle();

      if (usernameCheckError) {
        console.error("Username availability check failed", usernameCheckError);
        if (usernameCheckError.code === "PGRST205" || usernameCheckError.code === "42P01") {
          setError(
            "Supabase cannot find public.profiles. Run supabase/schema.sql in the SQL Editor and ensure the Data API is enabled with the public schema exposed · Supabase-ல் supabase/schema.sql இயக்கி Data API-யில் public schema-வைச் சேர்க்கவும்.",
          );
        } else {
          setError(`Could not check username availability: ${getErrorMessage(usernameCheckError)}`);
        }
        return;
      }
      if (existingUser) {
        setError("That username is already taken · இந்தப் பயனர்பெயர் ஏற்கனவே பயன்படுத்தப்படுகிறது.");
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: fullName, username: normalizedUsername },
        },
      });

      if (signUpError) {
        setError(getErrorMessage(signUpError));
        return;
      }
      if (data.session) {
        navigate({ to: "/account", replace: true });
        return;
      }

      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInData?.session) {
        navigate({ to: "/account", replace: true });
        return;
      }
      setError(
        getErrorMessage(signInError) ??
          "Sign up could not be completed. Please try again · பதிவு செய்ய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      );
    } catch (signupError) {
      setError(getErrorMessage(signupError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      ta="கணக்கை உருவாக்கவும்"
      en="Create your account"
      subtitle={{
        ta: "குடிமக்கள் வலையமைப்பில் இணையுங்கள்.",
        en: "Join the civic network.",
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
            minLength={3}
            maxLength={30}
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            className="mt-1.5"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            <span lang="ta">உள்நுழைய இதைப் பயன்படுத்துவீர்கள்.</span>
            <span lang="en">You will use this to sign in.</span>
          </p>
        </div>
        <div>
          <Label htmlFor="fullName">
            <span lang="ta">முழுப் பெயர்</span>
            <span lang="en">Full name</span>
          </Label>
          <Input
            id="fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5"
          />
        </div>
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
          <p className="mt-1 text-xs text-muted-foreground">
            <span lang="ta">கணக்கு மீட்புக்குத் தேவை.</span>
            <span lang="en">Required for account recovery.</span>
          </p>
        </div>
        <div>
          <Label htmlFor="password">
            <span lang="ta">கடவுச்சொல்</span>
            <span lang="en">Password</span>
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
          <p className="mt-1 text-xs text-muted-foreground">
            <span lang="ta">குறைந்தது 8 எழுத்துகள்.</span>
            <span lang="en">Minimum 8 characters.</span>
          </p>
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
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
          <span lang="ta">பதிவு செய்க</span>
          <span lang="en">Sign up</span>
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <span lang="ta">ஏற்கனவே கணக்கு உள்ளதா?</span> <span lang="en">Already registered?</span>{" "}
        <Link to="/auth/login" className="font-semibold text-primary hover:underline">
          <span lang="ta">உள்நுழைக</span>
          <span lang="en">Log in</span>
        </Link>
      </p>
    </AuthCard>
  );
}
