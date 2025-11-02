import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { action } = await request.json();

  // In production, this would actually control the bot
  // action can be: "start", "stop", "restart"

  return NextResponse.json({
    success: true,
    message: `Bot ${action} command executed successfully`,
    action,
  });
}
