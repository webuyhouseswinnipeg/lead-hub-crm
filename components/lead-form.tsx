"use client";

import { useActionState } from "react";
import { createLeadAction, updateLeadAction } from "@/lib/actions/lead-actions";
import { Lead, LeadSource, LeadStage, LeadTemperature } from "@/lib/types";

const sources: LeadSource[] = ["website", "facebook", "instagram", "flyer", "call", "referral", "other"];
const temperatures: LeadTemperature[] = ["hot", "warm", "cold"];
const stages: LeadStage[] = ["new", "contacted", "offer_sent", "follow_up", "under_contract", "closed", "dead"];

function toDateInputValue(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toISOString().slice(0, 16);
}

export default function LeadForm({ lead }: { lead?: Lead }) {
  const isEdit = Boolean(lead);

  async function handleAction(_prev: unknown, formData: FormData) {
    try {
      if (isEdit) {
        await updateLeadAction(lead!.id, formData);
      } else {
        await createLeadAction(formData);
      }
      return { error: null };
    } catch (e) {
      // redirect() throws NEXT_REDIRECT — re-throw it
      if (e instanceof Error && e.message === "NEXT_REDIRECT") throw e;
      throw e;
    }
  }

  const [, dispatch, isPending] = useActionState(handleAction, { error: null });

  const inputClass =
    "w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";
  const labelClass = "mb-1 block text-sm font-medium text-zinc-700";

  return (
    <form action={dispatch} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className={labelClass}>Full Name *</label>
          <input id="full_name" name="full_name" required defaultValue={lead?.full_name} className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input id="phone" name="phone" defaultValue={lead?.phone ?? ""} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" defaultValue={lead?.email ?? ""} className={inputClass} />
        </div>
        <div>
          <label htmlFor="property_address" className={labelClass}>Property Address</label>
          <input id="property_address" name="property_address" defaultValue={lead?.property_address ?? ""} className={inputClass} />
        </div>
        <div>
          <label htmlFor="city" className={labelClass}>City</label>
          <input id="city" name="city" defaultValue={lead?.city ?? "Winnipeg"} className={inputClass} />
        </div>
        <div>
          <label htmlFor="source" className={labelClass}>Source</label>
          <select id="source" name="source" defaultValue={lead?.source ?? "other"} className={inputClass}>
            {sources.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="temperature" className={labelClass}>Temperature</label>
          <select id="temperature" name="temperature" defaultValue={lead?.temperature ?? "warm"} className={inputClass}>
            {temperatures.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="stage" className={labelClass}>Stage</label>
          <select id="stage" name="stage" defaultValue={lead?.stage ?? "new"} className={inputClass}>
            {stages.map((s) => (
              <option key={s} value={s}>{s.replace("_", " ")}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className={labelClass}>Timeline</label>
          <input id="timeline" name="timeline" defaultValue={lead?.timeline ?? ""} className={inputClass} />
        </div>
        <div>
          <label htmlFor="asking_price" className={labelClass}>Asking Price</label>
          <input id="asking_price" name="asking_price" type="number" defaultValue={lead?.asking_price ?? ""} className={inputClass} />
        </div>
        <div>
          <label htmlFor="next_follow_up_at" className={labelClass}>Next Follow-up</label>
          <input id="next_follow_up_at" name="next_follow_up_at" type="datetime-local" defaultValue={toDateInputValue(lead?.next_follow_up_at ?? null)} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="motivation" className={labelClass}>Motivation</label>
        <textarea id="motivation" name="motivation" rows={2} defaultValue={lead?.motivation ?? ""} className={inputClass} />
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>Notes</label>
        <textarea id="notes" name="notes" rows={3} defaultValue={lead?.notes ?? ""} className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : isEdit ? "Update Lead" : "Create Lead"}
      </button>
    </form>
  );
}
