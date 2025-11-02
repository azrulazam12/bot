import { NextResponse } from "next/server";

export async function GET() {
  // In production, fetch from database
  const users = [
    {
      id: 1,
      name: "Ahmad Rizki",
      phone: "6281234567890",
      messageCount: 45,
      lastActive: "2 menit lalu",
      status: "active",
    },
    {
      id: 2,
      name: "Siti Nurhaliza",
      phone: "6281234567891",
      messageCount: 32,
      lastActive: "10 menit lalu",
      status: "active",
    },
  ];

  return NextResponse.json({
    success: true,
    data: users,
    total: 89,
  });
}
