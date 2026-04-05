import Link from "next/link";
import { getLeads } from "@/lib/lead-service";

export default async function LeadsPage() {
  const leads = await getLeads();

  return (
    <main className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Leads</h1>
          <div className="flex items-center gap-3">
            <Link
              href="/leads/new"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              + New Lead
            </Link>
            <Link href="/" className="text-sm text-blue-600 underline">
              Dashboard
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-zinc-100 text-left">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Address</th>
                <th className="p-3">Source</th>
                <th className="p-3">Temp</th>
                <th className="p-3">Stage</th>
                <th className="p-3">Next Follow-up</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-t border-zinc-100 hover:bg-zinc-50">
                  <td className="p-3 font-medium">
                    <Link href={`/leads/${lead.id}`} className="text-blue-700 underline">
                      {lead.full_name}
                    </Link>
                  </td>
                  <td className="p-3">{lead.property_address ?? "—"}</td>
                  <td className="p-3 uppercase">{lead.source}</td>
                  <td className="p-3 uppercase">{lead.temperature}</td>
                  <td className="p-3 uppercase">{lead.stage.replace("_", " ")}</td>
                  <td className="p-3">
                    {lead.next_follow_up_at
                      ? new Date(lead.next_follow_up_at).toLocaleString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
