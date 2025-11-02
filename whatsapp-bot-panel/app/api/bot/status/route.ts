import { NextResponse } from "next/server";

export async function GET() {
  // In production, this would check actual bot status
  return NextResponse.json({
    status: "online",
    uptime: "2h 34m",
    memory: "245 MB",
    connection: "stable",
  });
}
