import Link from "next/link";
import { getDashboardMetrics } from "@/lib/dashboard-service";

export default async function Home() {
  const m = await getDashboardMetrics();

  return (
    <main className="min-h-screen bg-zinc-50 p-8 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Lead Hub CRM</h1>
        <p className="mt-2 text-zinc-600">
          One-stop lead management for website + manual intake.
        </p>

        {/* Metrics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Leads" value={m.totalLeads} />
          <StatCard
            label="Hot"
            value={m.byTemperature.hot}
            accent="text-red-600"
          />
          <StatCard
            label="Warm"
            value={m.byTemperature.warm}
            accent="text-amber-600"
          />
          <StatCard
            label="Cold"
            value={m.byTemperature.cold}
            accent="text-blue-600"
          />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Overdue Follow-ups"
            value={m.overdueFollowUps}
            accent={m.overdueFollowUps > 0 ? "text-red-600" : undefined}
          />
          <StatCard label="New This Week" value={m.newLeadsThisWeek} />
          <StatCard label="New This Month" value={m.newLeadsThisMonth} />
        </div>

        {/* Stage breakdown */}
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(m.byStage).map(([stage, count]) => (
            <span
              key={stage}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600"
            >
              {stage.replace("_", " ")}: <strong>{count}</strong>
            </span>
          ))}
        </div>

        {/* Navigation cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <NavCard
            href="/leads"
            title="Leads"
            description="View and manage all leads in one place."
          />
          <NavCard
            href="/pipeline"
            title="Pipeline"
            description="Track lead stages from New to Closed."
          />
          <NavCard
            href="/follow-ups"
            title="Follow-ups"
            description="See today and overdue follow-up tasks."
          />
        </div>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${accent ?? "text-zinc-900"}`}>
        {value}
      </p>
    </div>
  );
}

function NavCard({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow"
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-zinc-600">{description}</p>
    </Link>
  );
}
