import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { NOVIDADES, formatNovidadeDate } from "@/data/novidades";

export const Route = createFileRoute("/novidades")({
  head: () => ({
    meta: [
      { title: "Novidades: Saneducoin" },
      {
        name: "description",
        content: "Acompanhe as atualizações do Saneducoin, da mais recente para a mais antiga.",
      },
      { property: "og:title", content: "Novidades: Saneducoin" },
      { property: "og:description", content: "Veja o que mudou no Saneducoin a cada atualização." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Novidades,
});

function Novidades() {
  return (
    <AppShell>
      <h1 className="text-2xl font-black">Novidades</h1>
      <p className="mt-1 text-muted-foreground">O que mudou no Saneducoin a cada atualização.</p>
      <ol className="mt-5 space-y-3">
        {NOVIDADES.map((n) => (
          <li key={n.date + n.title} className="rounded-2xl bg-card p-4 shadow-card">
            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden="true">
                {n.emoji}
              </span>
              <div className="min-w-0">
                <time dateTime={n.date} className="text-xs font-bold text-muted-foreground">
                  {formatNovidadeDate(n.date)}
                </time>
                <h2 className="font-extrabold leading-tight">{n.title}</h2>
              </div>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {n.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Conteúdo educativo. Não é recomendação de investimento.
      </p>
    </AppShell>
  );
}
