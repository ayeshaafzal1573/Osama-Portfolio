import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const { error } = await supabase
      .from("contact_submissions")
      .insert({ name, email, subject, message });

    if (error) {
      console.error("Supabase contact insert error:", error);
      return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving contact submission:", error);
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
}
