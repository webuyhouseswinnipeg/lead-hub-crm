import { mockLeads } from "./mock-data";
import { hasSupabase, requireSupabase } from "./supabase";
import { Lead } from "./types";

export async function getLeads(): Promise<Lead[]> {
  if (!hasSupabase) return mockLeads;

  const supabase = requireSupabase();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data as Lead[]) ?? [];
}

export async function getLeadById(id: string): Promise<Lead | null> {
  if (!hasSupabase) return mockLeads.find((l) => l.id === id) ?? null;

  const supabase = requireSupabase();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Lead;
}
