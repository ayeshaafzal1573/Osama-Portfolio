import { NextResponse } from "next/server";

const CONFIG_ROW_ID = "00000000-0000-0000-0000-000000000001";

async function getClient() {
  try {
    const { getSupabase } = await import("@/lib/supabase");
    return getSupabase();
  } catch {
    return null;
  }
}

export async function GET() {
  const supabase = await getClient();

  if (!supabase) {
    const defaultConfig = await import("@/public/config.json");
    return NextResponse.json(defaultConfig.default || defaultConfig);
  }

  try {
    const { data, error } = await supabase
      .from("portfolio_config")
      .select("config")
      .eq("id", CONFIG_ROW_ID)
      .single();

    if (error) {
      console.error("Supabase GET error:", error);
      const defaultConfig = await import("@/public/config.json");
      return NextResponse.json(defaultConfig.default || defaultConfig);
    }

    return NextResponse.json(data.config);
  } catch (error) {
    console.error("Error fetching config:", error);
    const defaultConfig = await import("@/public/config.json");
    return NextResponse.json(defaultConfig.default || defaultConfig);
  }
}

export async function POST(request: Request) {
  const supabase = await getClient();

  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  try {
    const data = await request.json();

    const { error } = await supabase
      .from("portfolio_config")
      .upsert(
        { id: CONFIG_ROW_ID, config: data, updated_at: new Date().toISOString() },
        { onConflict: "id" }
      );

    if (error) {
      console.error("Supabase POST error:", error);
      return NextResponse.json({ error: "Failed to save config" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving config:", error);
    return NextResponse.json({ error: "Failed to save config" }, { status: 500 });
  }
}
