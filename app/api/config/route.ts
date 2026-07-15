import { NextResponse } from "next/server";
import { getRedisClient } from "@/lib/redis";

const REDIS_KEY = "portfolio-config";

export async function GET() {
  try {
    const client = await getRedisClient();
    const config = await client.get(REDIS_KEY);
    return NextResponse.json(config ? JSON.parse(config) : {});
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
