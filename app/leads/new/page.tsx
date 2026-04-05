import Link from "next/link";
import LeadForm from "@/components/lead-form";

export default function NewLeadPage() {
  return (
    <main className="min-h-screen bg-zinc-50 p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">New Lead</h1>
          <Link href="/leads" className="text-sm text-blue-600 underline">
            Back to leads
          </Link>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6">
          <LeadForm />
        </div>
      </div>
    </main>
  );
}
