"use server";

import { revalidatePath } from "next/cache";
import { createActivity } from "@/lib/activity-service";
import { LeadActivity } from "@/lib/types";

export async function createActivityAction(formData: FormData) {
  const lead_id = formData.get("lead_id") as string;
  const type = formData.get("type") as LeadActivity["type"];
  const summary = formData.get("summary") as string;

  if (!lead_id || !type || !summary) {
    return { error: "All fields are required" };
  }

  await createActivity({ lead_id, type, summary });
  revalidatePath(`/leads/${lead_id}`);
  return { error: null };
}
