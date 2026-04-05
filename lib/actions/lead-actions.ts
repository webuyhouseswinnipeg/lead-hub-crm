"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createLead, updateLead, deleteLead } from "@/lib/lead-service";
import { LeadSource, LeadTemperature, LeadStage } from "@/lib/types";

export async function createLeadAction(formData: FormData) {
  const lead = await createLead({
    full_name: formData.get("full_name") as string,
    phone: (formData.get("phone") as string) || null,
    email: (formData.get("email") as string) || null,
    property_address: (formData.get("property_address") as string) || null,
    city: (formData.get("city") as string) || "Winnipeg",
    source: (formData.get("source") as LeadSource) || "other",
    temperature: (formData.get("temperature") as LeadTemperature) || "warm",
    stage: (formData.get("stage") as LeadStage) || "new",
    motivation: (formData.get("motivation") as string) || null,
    timeline: (formData.get("timeline") as string) || null,
    asking_price: formData.get("asking_price")
      ? Number(formData.get("asking_price"))
      : null,
    next_follow_up_at: (formData.get("next_follow_up_at") as string) || null,
    notes: (formData.get("notes") as string) || null,
  });

  revalidatePath("/leads");
  revalidatePath("/pipeline");
  revalidatePath("/follow-ups");
  revalidatePath("/");
  redirect(`/leads/${lead!.id}`);
}

export async function updateLeadAction(id: string, formData: FormData) {
  await updateLead(id, {
    full_name: formData.get("full_name") as string,
    phone: (formData.get("phone") as string) || null,
    email: (formData.get("email") as string) || null,
    property_address: (formData.get("property_address") as string) || null,
    city: (formData.get("city") as string) || "Winnipeg",
    source: (formData.get("source") as LeadSource) || "other",
    temperature: (formData.get("temperature") as LeadTemperature) || "warm",
    stage: (formData.get("stage") as LeadStage) || "new",
    motivation: (formData.get("motivation") as string) || null,
    timeline: (formData.get("timeline") as string) || null,
    asking_price: formData.get("asking_price")
      ? Number(formData.get("asking_price"))
      : null,
    next_follow_up_at: (formData.get("next_follow_up_at") as string) || null,
    notes: (formData.get("notes") as string) || null,
  });

  revalidatePath("/leads");
  revalidatePath(`/leads/${id}`);
  revalidatePath("/pipeline");
  revalidatePath("/follow-ups");
  revalidatePath("/");
  redirect(`/leads/${id}`);
}

export async function deleteLeadAction(id: string) {
  await deleteLead(id);
  revalidatePath("/leads");
  revalidatePath("/pipeline");
  revalidatePath("/follow-ups");
  revalidatePath("/");
  redirect("/leads");
}
