import Link from "next/link";
import { getLeadById } from "@/lib/lead-service";
import DeleteLeadButton from "@/components/delete-lead-button";
import ActivityForm from "@/components/activity-form";
import ActivityTimeline from "@/components/activity-timeline";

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
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold">{lead.full_name}</h1>
            <div className="flex items-center gap-2">
              <Link
                href={`/leads/${id}/edit`}
                className="rounded-md border border-zinc-300 px-3 py-1 text-sm text-zinc-600 hover:bg-zinc-50"
              >
                Edit
              </Link>
              <DeleteLeadButton id={id} />
              <Link href="/leads" className="text-sm text-blue-600 underline ml-2">
                Back
              </Link>
            </div>
          </div>

          <div className="grid gap-3 text-sm">
            <p><strong>Phone:</strong> {lead.phone ?? "—"}</p>
            <p><strong>Email:</strong> {lead.email ?? "—"}</p>
            <p><strong>Property:</strong> {lead.property_address ?? "—"}</p>
            <p><strong>City:</strong> {lead.city ?? "—"}</p>
            <p><strong>Source:</strong> {lead.source}</p>
            <p><strong>Temperature:</strong>{" "}
              <span className={
                lead.temperature === "hot" ? "text-red-600 font-semibold" :
                lead.temperature === "warm" ? "text-amber-600 font-semibold" :
                "text-blue-600 font-semibold"
              }>
                {lead.temperature}
              </span>
            </p>
            <p><strong>Stage:</strong> {lead.stage.replace("_", " ")}</p>
            <p><strong>Motivation:</strong> {lead.motivation ?? "—"}</p>
            <p><strong>Timeline:</strong> {lead.timeline ?? "—"}</p>
            <p><strong>Asking Price:</strong> {lead.asking_price ? `$${lead.asking_price.toLocaleString()}` : "—"}</p>
            <p>
              <strong>Next Follow-up:</strong>{" "}
              {lead.next_follow_up_at
                ? new Date(lead.next_follow_up_at).toLocaleString()
                : "—"}
            </p>
            <p><strong>Notes:</strong> {lead.notes ?? "—"}</p>
          </div>
        </div>

        {/* Activity section */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold">Activity</h2>
          <ActivityForm leadId={id} />
          <div className="mt-6">
            <ActivityTimeline leadId={id} />
          </div>
        </div>
      </div>
    </main>
  );
}
