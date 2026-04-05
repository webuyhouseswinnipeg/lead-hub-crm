import Link from "next/link";
import { getLeadById } from "@/lib/lead-service";
import LeadForm from "@/components/lead-form";

export default async function EditLeadPage({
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
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Edit Lead</h1>
          <Link href={`/leads/${id}`} className="text-sm text-blue-600 underline">
            Back to lead
          </Link>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <LeadForm lead={lead} />
        </div>
      </div>
    </main>
  );
}
