import Link from "next/link";
import { getLeadById } from "@/lib/lead-service";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await getLeadById(id);

  if (!lead) {
    return (
      <main className="min-h-screen bg-zinc-50 p-6">
        <div className="mx-auto max-w-3xl">
          <p>Lead not found.</p>
          <Link href="/leads" className="text-blue-600 underline">
            Back to leads
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-3xl rounded-lg border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">{lead.full_name}</h1>
          <Link href="/leads" className="text-blue-600 underline">
            Back to leads
          </Link>
        </div>

        <div className="grid gap-3 text-sm">
          <p><strong>Phone:</strong> {lead.phone ?? "—"}</p>
          <p><strong>Email:</strong> {lead.email ?? "—"}</p>
          <p><strong>Property:</strong> {lead.property_address ?? "—"}</p>
          <p><strong>Source:</strong> {lead.source}</p>
          <p><strong>Temperature:</strong> {lead.temperature}</p>
          <p><strong>Stage:</strong> {lead.stage}</p>
          <p><strong>Motivation:</strong> {lead.motivation ?? "—"}</p>
          <p><strong>Timeline:</strong> {lead.timeline ?? "—"}</p>
          <p><strong>Asking Price:</strong> {lead.asking_price ?? "—"}</p>
          <p>
            <strong>Next Follow-up:</strong>{" "}
            {lead.next_follow_up_at
              ? new Date(lead.next_follow_up_at).toLocaleString()
              : "—"}
          </p>
          <p><strong>Notes:</strong> {lead.notes ?? "—"}</p>
        </div>
      </div>
    </main>
  );
}
