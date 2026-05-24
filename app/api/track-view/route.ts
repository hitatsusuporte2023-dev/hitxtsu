import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || "", process.env.SUPABASE_SERVICE_ROLE_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(async () => {
      const raw = await req.text();
      try {
        return JSON.parse(raw);
      } catch {
        return {};
      }
    });
    const username = String(body.username || "").trim();
    if (!username) return NextResponse.json({ ok: false }, { status: 400 });

    await supabase.from("profile_analytics").insert({
      profile_username: username,
      referrer: body.referrer ? String(body.referrer).slice(0, 255) : null,
      user_agent: req.headers.get("user-agent") || "unknown",
      duration_seconds: Number(body.durationSeconds || 0)
    });

    const { data: profile } = await supabase.from("profile_settings").select("id,views_count").eq("username", username).maybeSingle();
    if (profile?.id) {
      await supabase.from("profile_settings").update({ views_count: Number(profile.views_count || 0) + 1 }).eq("id", profile.id);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
