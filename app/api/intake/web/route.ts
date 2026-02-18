import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const full_name = body.full_name || body.name || "Unknown Lead";
    const phone = body.phone ?? null;
    const email = body.email ?? null;
    const property_address = body.property_address ?? body.address ?? null;
    const motivation = body.motivation ?? null;
    const timeline = body.timeline ?? null;
    const notes = body.notes ?? null;

    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          full_name,
          phone,
          email,
          property_address,
          source: "website",
          temperature: "warm",
          stage: "new",
          motivation,
          timeline,
          notes,
        },
      ])
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, leadId: data.id });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
