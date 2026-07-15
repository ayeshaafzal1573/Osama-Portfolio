import { NextResponse } from "next/server";
import { getRedisClient } from "@/lib/redis";

const REDIS_KEY = "portfolio-config";

export async function GET() {
  try {
    const client = await getRedisClient();
    const stored = await client.get(REDIS_KEY);

    if (stored) {
      return NextResponse.json(JSON.parse(stored));
    }

    // Fallback: agar Redis me kuch nahi hai, default config.json return karo
    const defaultConfig = await import("@/public/config.json");
    return NextResponse.json(defaultConfig.default || defaultConfig);
  } catch (error) {
    console.error("Error fetching config:", error);
    return NextResponse.json(
      { error: "Failed to fetch config" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const client = await getRedisClient();
    await client.set(REDIS_KEY, JSON.stringify(data));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving config:", error);
    return NextResponse.json(
      { error: "Failed to save config" },
      { status: 500 }
    );
  }
}
