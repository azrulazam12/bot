import { NextResponse } from "next/server";

export async function GET() {
  // In production, fetch from database
  const messages = [
    {
      id: 1,
      sender: "Ahmad Rizki",
      phone: "6281234567890",
      message: "Halo bot, bisa bantu saya?",
      time: "10:30 AM",
      type: "text",
      isGroup: false,
    },
    {
      id: 2,
      sender: "Siti Nurhaliza",
      phone: "6281234567891",
      message: ".menu",
      time: "10:32 AM",
      type: "text",
      isGroup: false,
    },
  ];

  return NextResponse.json({
    success: true,
    data: messages,
    total: 1247,
  });
}
