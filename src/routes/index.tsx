import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Site Mínimo" },
      {
        name: "description",
        content: "Uma página em branco. Nada mais, nada menos.",
      },
      { property: "og:title", content: "Site Mínimo" },
      {
        property: "og:description",
        content: "Uma página em branco. Nada mais, nada menos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
      <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">
        nada
      </p>
      <h1 className="text-4xl font-light tracking-tight text-foreground sm:text-6xl">
        Uma página vazia.
      </h1>
      <p className="max-w-sm text-center text-sm leading-relaxed text-muted-foreground">
        É isso. Sem menu, sem botões, sem enfeite.
      </p>
    </main>
  );
}
