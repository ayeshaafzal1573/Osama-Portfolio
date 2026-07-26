import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
    const { error } = await supabase
      .from("portfolio_config")
      .select("id")
      .limit(1);

    if (error) {
      return NextResponse.json({ status: "error", message: error.message }, { status: 500 });
    }

    return NextResponse.json({ status: "ok", timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json({ status: "error", message: "Supabase not configured" }, { status: 503 });
  }
}
