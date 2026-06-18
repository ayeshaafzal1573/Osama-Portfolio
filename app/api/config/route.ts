import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const filePath = path.join(process.cwd(), "public", "config.json");
    
    // Format JSON with 2 spaces for readability
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save config.json", error);
    return NextResponse.json({ error: "Failed to save config.json" }, { status: 500 });
  }
}
