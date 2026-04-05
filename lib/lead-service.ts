import { mockLeads } from "./mock-data";
import { hasSupabase } from "./supabase/browser";
import { createClient } from "./supabase/server";
import { Lead } from "./types";

export async function getLeads(): Promise<Lead[]> {
  if (!hasSupabase) return mockLeads;

  const supabase = (await createClient())!;
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as Lead[]) ?? [];
}

export async function getLeadById(id: string): Promise<Lead | null> {
  if (!hasSupabase) return mockLeads.find((l) => l.id === id) ?? null;

  const supabase = (await createClient())!;
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Lead;
}

export async function createLead(
  leadData: Partial<Lead>
): Promise<Lead | null> {
  if (!hasSupabase) {
    const newLead: Lead = {
      id: String(Date.now()),
      full_name: leadData.full_name ?? "Unknown",
      phone: leadData.phone ?? null,
      email: leadData.email ?? null,
      property_address: leadData.property_address ?? null,
      city: leadData.city ?? "Winnipeg",
      source: leadData.source ?? "other",
      temperature: leadData.temperature ?? "warm",
      stage: leadData.stage ?? "new",
      motivation: leadData.motivation ?? null,
      timeline: leadData.timeline ?? null,
      asking_price: leadData.asking_price ?? null,
      last_contact_at: null,
      next_follow_up_at: leadData.next_follow_up_at ?? null,
      notes: leadData.notes ?? null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockLeads.unshift(newLead);
    return newLead;
  }

  const supabase = (await createClient())!;
  const { data, error } = await supabase
    .from("leads")
    .insert([leadData])
    .select()
    .single();

  if (error) throw error;
  return data as Lead;
}

export async function updateLead(
  id: string,
  leadData: Partial<Lead>
): Promise<Lead | null> {
  if (!hasSupabase) {
    const idx = mockLeads.findIndex((l) => l.id === id);
    if (idx === -1) return null;
    mockLeads[idx] = { ...mockLeads[idx], ...leadData, updated_at: new Date().toISOString() };
    return mockLeads[idx];
  }

  const supabase = (await createClient())!;
  const { data, error } = await supabase
    .from("leads")
    .update(leadData)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Lead;
}

export async function deleteLead(id: string): Promise<void> {
  if (!hasSupabase) {
    const idx = mockLeads.findIndex((l) => l.id === id);
    if (idx !== -1) mockLeads.splice(idx, 1);
    return;
  }

  const supabase = (await createClient())!;
  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) throw error;
}
