import Link from "next/link";
import { getLeads } from "@/lib/lead-service";

export default async function FollowUpsPage() {
  const leads = await getLeads();
  const now = Date.now();

  const withFollowUps = leads
    .filter((l) => l.next_follow_up_at)
    .sort(
      (a, b) =>
        new Date(a.next_follow_up_at!).getTime() -
        new Date(b.next_follow_up_at!).getTime()
    );

  return (
    <main className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Follow-ups</h1>
          <Link href="/" className="text-sm text-blue-600 underline">
            Back to dashboard
          </Link>
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-zinc-100 text-left">
              <tr>
                <th className="p-3">Lead</th>
                <th className="p-3">Address</th>
                <th className="p-3">When</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {withFollowUps.map((lead) => {
                const at = new Date(lead.next_follow_up_at!);
                const overdue = at.getTime() < now;
                return (
                  <tr key={lead.id} className="border-t border-zinc-100">
                    <td className="p-3">
                      <Link href={`/leads/${lead.id}`} className="text-blue-700 underline">
                        {lead.full_name}
                      </Link>
                    </td>
                    <td className="p-3">{lead.property_address ?? "—"}</td>
                    <td className="p-3">{at.toLocaleString()}</td>
                    <td className={`p-3 font-medium ${overdue ? "text-red-600" : "text-emerald-700"}`}>
                      {overdue ? "Overdue" : "Upcoming"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
