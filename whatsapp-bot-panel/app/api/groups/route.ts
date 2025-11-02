import { NextResponse } from "next/server";

export async function GET() {
  // In production, fetch from database
  const groups = [
    {
      id: 1,
      name: "Grup Developer Indonesia",
      members: 256,
      messageCount: 1234,
      lastActive: "5 menit lalu",
      status: "active",
    },
    {
      id: 2,
      name: "Komunitas Bot WhatsApp",
      members: 189,
      messageCount: 892,
      lastActive: "15 menit lalu",
      status: "active",
    },
  ];

  return NextResponse.json({
    success: true,
    data: groups,
    total: 12,
  });
}
