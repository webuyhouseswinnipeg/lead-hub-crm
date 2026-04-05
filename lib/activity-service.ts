import { mockActivities } from "./mock-data";
import { hasSupabase } from "./supabase/browser";
import { createClient } from "./supabase/server";
import { LeadActivity } from "./types";

export async function getActivitiesByLeadId(
  leadId: string
): Promise<LeadActivity[]> {
  if (!hasSupabase) {
    return mockActivities.filter((a) => a.lead_id === leadId);
  }

  const supabase = (await createClient())!;
  const { data, error } = await supabase
    .from("lead_activities")
    .select("*")
    .eq("lead_id", leadId)
    .order("happened_at", { ascending: false });

  if (error) throw error;
  return (data as LeadActivity[]) ?? [];
}

export async function createActivity(activityData: {
  lead_id: string;
  type: LeadActivity["type"];
  summary: string;
  happened_at?: string;
}): Promise<LeadActivity> {
  const happened_at = activityData.happened_at ?? new Date().toISOString();

  if (!hasSupabase) {
    const newActivity: LeadActivity = {
      id: String(Date.now()),
      lead_id: activityData.lead_id,
      type: activityData.type,
      summary: activityData.summary,
      happened_at,
      created_at: new Date().toISOString(),
    };
    mockActivities.unshift(newActivity);
    return newActivity;
  }

  const supabase = (await createClient())!;

  const { data, error } = await supabase
    .from("lead_activities")
    .insert([{ ...activityData, happened_at }])
    .select()
    .single();

  if (error) throw error;

  // Update last_contact_at on the lead for non-note activities
  if (activityData.type !== "note") {
    await supabase
      .from("leads")
      .update({ last_contact_at: happened_at })
      .eq("id", activityData.lead_id);
  }

  return data as LeadActivity;
}
