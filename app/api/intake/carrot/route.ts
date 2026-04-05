import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

/**
 * InvestorCarrot Webhook Endpoint
 *
 * Accepts leads from InvestorCarrot form submissions.
 * Handles both JSON and form-urlencoded payloads.
 *
 * InvestorCarrot common fields:
 *   first_name, last_name, phone, email, address (or property_address),
 *   city, state, zip, message, motivation, timeframe, how_did_you_hear
 *
 * Setup in InvestorCarrot:
 *   1. Go to Settings > Integrations > Webhooks
 *   2. Add webhook URL: https://your-domain.com/api/intake/carrot
 *   3. Set CARROT_WEBHOOK_SECRET in your .env.local
 *   4. Add ?token=YOUR_SECRET to the webhook URL for verification
 */

export async function POST(req: NextRequest) {
  try {
    // Verify webhook secret if configured
    const secret = process.env.CARROT_WEBHOOK_SECRET;
    if (secret) {
      const token =
        req.nextUrl.searchParams.get("token") ??
        req.headers.get("x-webhook-secret");
      if (token !== secret) {
        return NextResponse.json(
          { ok: false, error: "Unauthorized" },
          { status: 401 }
        );
      }
    }

    // Parse body — handle both JSON and form-encoded
    let body: Record<string, string>;
    const contentType = req.headers.get("content-type") ?? "";

    if (contentType.includes("application/x-www-form-urlencoded")) {
      const text = await req.text();
      const params = new URLSearchParams(text);
      body = Object.fromEntries(params.entries());
    } else {
      body = await req.json();
    }

    // Map InvestorCarrot fields to our schema
    const firstName = body.first_name ?? body.firstName ?? "";
    const lastName = body.last_name ?? body.lastName ?? "";
    const full_name =
      body.full_name ??
      body.name ??
      (`${firstName} ${lastName}`.trim() || "Unknown Lead");

    const phone = body.phone ?? body.phone_number ?? null;
    const email = body.email ?? body.email_address ?? null;

    const property_address =
      body.property_address ??
      body.address ??
      body.street_address ??
      null;

    const city = body.city ?? "Winnipeg";

    // InvestorCarrot "message" field often contains the seller's situation
    const message = body.message ?? body.comments ?? null;
    const motivation =
      body.motivation ??
      body.reason_for_selling ??
      body.reason ??
      null;

    const timeline =
      body.timeframe ??
      body.timeline ??
      body.when_sell ??
      null;

    const askingPriceRaw = body.asking_price ?? body.price ?? null;
    const asking_price = askingPriceRaw
      ? Number(String(askingPriceRaw).replace(/[^0-9.]/g, "")) || null
      : null;

    // Build notes from extra fields
    const notesParts: string[] = [];
    if (message) notesParts.push(message);
    if (body.how_did_you_hear) notesParts.push(`Source: ${body.how_did_you_hear}`);
    if (body.condition) notesParts.push(`Condition: ${body.condition}`);
    if (body.occupancy) notesParts.push(`Occupancy: ${body.occupancy}`);
    if (body.bedrooms) notesParts.push(`Beds: ${body.bedrooms}`);
    if (body.bathrooms) notesParts.push(`Baths: ${body.bathrooms}`);
    const notes = notesParts.length > 0 ? notesParts.join("\n") : null;

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          full_name,
          phone,
          email,
          property_address,
          city,
          source: "website",
          temperature: "warm",
          stage: "new",
          motivation,
          timeline,
          asking_price,
          notes,
        },
      ])
      .select("id")
      .single();

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true, leadId: data.id });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

// Also accept GET for webhook verification pings
export async function GET() {
  return NextResponse.json({ ok: true, endpoint: "carrot-webhook" });
}
