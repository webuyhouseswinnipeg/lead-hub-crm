"use client";

import { useActionState, useRef } from "react";
import { createActivityAction } from "@/lib/actions/activity-actions";

const activityTypes = [
  { value: "call", label: "Call" },
  { value: "text", label: "Text" },
  { value: "email", label: "Email" },
  { value: "meeting", label: "Meeting" },
  { value: "note", label: "Note" },
];

export default function ActivityForm({ leadId }: { leadId: string }) {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleAction(_prev: unknown, formData: FormData) {
    const result = await createActivityAction(formData);
    if (!result.error) {
      formRef.current?.reset();
    }
    return result;
  }

  const [state, dispatch, isPending] = useActionState(handleAction, {
    error: null,
  });

  return (
    <form ref={formRef} action={dispatch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <input type="hidden" name="lead_id" value={leadId} />

      <div className="sm:w-32">
        <label htmlFor="activity-type" className="mb-1 block text-xs font-medium text-zinc-600">
          Type
        </label>
        <select
          id="activity-type"
          name="type"
          className="w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
        >
          {activityTypes.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label htmlFor="activity-summary" className="mb-1 block text-xs font-medium text-zinc-600">
          Summary
        </label>
        <input
          id="activity-summary"
          name="summary"
          required
          placeholder="What happened?"
          className="w-full rounded-md border border-zinc-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-zinc-800 px-4 py-1.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
      >
        {isPending ? "Logging..." : "Log"}
      </button>

      {state?.error && (
        <p className="text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
