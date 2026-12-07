import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import {
  getErrorMessage,
  isSupabaseConfigured,
  SUPABASE_CONFIG_ERROR,
  supabase,
} from "@/integrations/supabase/client";
import type { Todo } from "@/integrations/supabase/database.types";

export function TodosPanel({ compact = false }: { compact?: boolean }) {
  const { user, loading: authLoading } = useAuth();
  const [todos, setTodos] = useState<Pick<Todo, "id" | "name">[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loginRequired, setLoginRequired] = useState(false);
  const userId = user?.id;

  useEffect(() => {
    let cancelled = false;

    async function loadTodos() {
      if (authLoading) return;
      if (!userId) {
        setTodos([]);
        setError(null);
        setLoginRequired(true);
        setLoading(false);
        return;
      }

      setLoginRequired(false);
      setLoading(true);
      setError(null);
      if (!isSupabaseConfigured) {
        setError(SUPABASE_CONFIG_ERROR);
        setLoading(false);
        return;
      }

      try {
        const { data, error: queryError } = await supabase.from("todos").select("id, name");
        if (cancelled) return;
        if (queryError) {
          setError(getErrorMessage(queryError));
        } else {
          setTodos(data ?? []);
        }
      } catch (loadError) {
        if (!cancelled) setError(getErrorMessage(loadError));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadTodos();
    return () => {
      cancelled = true;
    };
  }, [authLoading, userId]);

  const visibleTodos = compact ? todos.slice(0, 3) : todos;

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-foreground">Todos</h2>
          <p className="text-xs text-muted-foreground">Tasks from your Supabase project</p>
        </div>
        {compact ? (
          <Link to="/todos" className="text-sm font-semibold text-primary hover:underline">
            View all
          </Link>
        ) : null}
      </header>

      {loading ? <p className="mt-4 text-sm text-muted-foreground">Loading todos…</p> : null}
      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}
      {!loading && !error && loginRequired ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Sign in to view your todos.{" "}
          <Link
            to="/auth/login"
            search={{ redirect: "/todos" }}
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      ) : null}
      {!loading && !error ? (
        loginRequired ? null : visibleTodos.length ? (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            {visibleTodos.map((todo) => (
              <li key={todo.id}>{todo.name}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">No todos found.</p>
        )
      ) : null}
    </section>
  );
}
