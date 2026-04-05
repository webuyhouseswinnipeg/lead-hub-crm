"use client";

import { deleteLeadAction } from "@/lib/actions/lead-actions";

export default function DeleteLeadButton({ id }: { id: string }) {
  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    await deleteLeadAction(id);
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
    >
      Delete
    </button>
  );
}
