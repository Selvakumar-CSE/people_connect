import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { TodosPanel } from "@/components/TodosPanel";

export const Route = createFileRoute("/todos")({
  ssr: false,
  head: () => ({
    meta: [{ title: "Todos — Protidhwani" }],
  }),
  component: TodosPage,
});

function TodosPage() {
  return (
    <AppShell title={{ bn: "பணிகள்", en: "Todos" }} showSearch={false}>
      <TodosPanel />
    </AppShell>
  );
}
