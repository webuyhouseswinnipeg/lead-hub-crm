import Link from "next/link";
import { getLeads } from "@/lib/lead-service";
import { LeadStage } from "@/lib/types";

const stages: LeadStage[] = [
  "new",
  "contacted",
  "offer_sent",
  "follow_up",
  "under_contract",
  "closed",
  "dead",
];

export default async function PipelinePage() {
  const leads = await getLeads();

  return (
    <main className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Pipeline</h1>
          <Link href="/" className="text-sm text-blue-600 underline">
            Back to dashboard
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => {
            const items = leads.filter((l) => l.stage === stage);
            return (
              <section key={stage} className="rounded-lg border border-zinc-200 bg-white p-3">
                <h2 className="mb-2 font-semibold uppercase">
                  {stage.replace("_", " ")} ({items.length})
                </h2>
                <div className="space-y-2">
                  {items.slice(0, 8).map((lead) => (
                    <Link
                      href={`/leads/${lead.id}`}
                      key={lead.id}
                      className="block rounded border border-zinc-100 p-2 text-sm hover:bg-zinc-50"
                    >
                      <p className="font-medium">{lead.full_name}</p>
                      <p className="text-zinc-600">{lead.property_address ?? "No address"}</p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
