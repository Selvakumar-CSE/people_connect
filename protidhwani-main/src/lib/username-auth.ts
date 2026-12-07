import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const signInInput = z.object({
  username: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(256),
});

async function getServiceRoleKey() {
  let serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey && import.meta.env.DEV && typeof process.loadEnvFile === "function") {
    const { existsSync } = await import("node:fs");
    if (existsSync(".env")) {
      process.loadEnvFile(".env");
      serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    }
  }
  return serviceRoleKey;
}

export const signInWithUsername = createServerFn({ method: "POST" })
  .validator(signInInput)
  .handler(async ({ data }) => {
    const url =
      process.env.SUPABASE_URL ??
      process.env.VITE_SUPABASE_URL ??
      import.meta.env.VITE_SUPABASE_URL;
    const anonKey =
      process.env.SUPABASE_ANON_KEY ??
      process.env.VITE_SUPABASE_ANON_KEY ??
      import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      throw new Error("Supabase server configuration is missing.");
    }

    const { createClient } = await import("@supabase/supabase-js");
    const authClient = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });

    let email = data.username;
    if (!data.username.includes("@")) {
      const serviceRoleKey = await getServiceRoleKey();
      if (!serviceRoleKey) {
        throw new Error(
          "Username sign-in is not configured. Set SUPABASE_SERVICE_ROLE_KEY on the server.",
        );
      }

      const adminClient = createClient(url, serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      const { data: profile, error: profileError } = await adminClient
        .from("profiles")
        .select("id")
        .eq("username", data.username)
        .maybeSingle();

      if (profileError) {
        console.error("Username sign-in profile lookup failed", profileError);
        throw new Error("Sign-in is temporarily unavailable. Please try again.");
      }
      if (!profile) throw new Error("Invalid username or password.");

      const { data: userResult, error: userError } = await adminClient.auth.admin.getUserById(
        profile.id,
      );
      if (userError) {
        console.error("Username sign-in account lookup failed", userError);
        throw new Error("Sign-in is temporarily unavailable. Please try again.");
      }
      if (!userResult.user.email) throw new Error("Invalid username or password.");
      email = userResult.user.email;
    }

    const { data: authData, error: authError } = await authClient.auth.signInWithPassword({
      email,
      password: data.password,
    });

    if (authError) {
      if (authError.status === 400 || authError.status === 401) {
        throw new Error("Invalid username or password.");
      }
      console.error("Username sign-in request failed", authError);
      throw new Error("Sign-in is temporarily unavailable. Please try again.");
    }
    if (!authData.session) throw new Error("Invalid username or password.");

    return {
      access_token: authData.session.access_token,
      refresh_token: authData.session.refresh_token,
    };
  });
