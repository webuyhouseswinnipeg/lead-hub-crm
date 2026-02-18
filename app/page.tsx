import Link from "next/link";

const cards = [
  {
    title: "Leads",
    href: "/leads",
    description: "View and manage all leads in one place.",
  },
  {
    title: "Pipeline",
    href: "/pipeline",
    description: "Track lead stages from New to Closed.",
  },
  {
    title: "Follow-ups",
    href: "/follow-ups",
    description: "See today and overdue follow-up tasks.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 p-8 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Lead Hub CRM (Phase 1)</h1>
        <p className="mt-2 text-zinc-600">
          One-stop lead management for website + manual intake.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow"
            >
              <h2 className="text-lg font-semibold">{card.title}</h2>
              <p className="mt-1 text-sm text-zinc-600">{card.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
