"use client";

import Link from "next/link";
import { useState } from "react";

export default function Dashboard() {
  const [botStatus, setBotStatus] = useState<"connected" | "disconnected" | "connecting">("disconnected");
  const [stats] = useState({
    totalMessages: 1247,
    activeChats: 23,
    commandsUsed: 456,
    uptime: "12h 34m"
  });

  const recentActivities = [
    { time: "2 menit lalu", action: "Command !ytmp3 digunakan", user: "+62 812-xxxx-1234" },
    { time: "5 menit lalu", action: "Command !sticker digunakan", user: "+62 813-xxxx-5678" },
    { time: "8 menit lalu", action: "Command !quotes digunakan", user: "+62 821-xxxx-9012" },
    { time: "12 menit lalu", action: "Command !anime digunakan", user: "+62 856-xxxx-3456" },
  ];

  const handleBotToggle = () => {
    if (botStatus === "disconnected") {
      setBotStatus("connecting");
      setTimeout(() => setBotStatus("connected"), 2000);
    } else {
      setBotStatus("disconnected");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">WA</span>
              </div>
              <span className="text-xl font-bold text-gray-900">WhatsApp Bot Panel</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
                Home
              </Link>
              <Link href="/dashboard" className="text-green-600 font-semibold">
                Dashboard
              </Link>
              <Link href="/setup" className="text-gray-700 hover:text-green-600 transition-colors">
                Setup
              </Link>
              <Link href="/docs" className="text-gray-700 hover:text-green-600 transition-colors">
                Dokumentasi
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Kelola dan monitor bot WhatsApp Anda</p>
        </div>

        {/* Bot Status Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Status Bot</h2>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  botStatus === "connected" ? "bg-green-500 animate-pulse" : 
                  botStatus === "connecting" ? "bg-yellow-500 animate-pulse" : 
                  "bg-red-500"
                }`}></div>
                <span className="text-gray-600 capitalize">
                  {botStatus === "connected" ? "Terhubung" : 
                   botStatus === "connecting" ? "Menghubungkan..." : 
                   "Tidak Terhubung"}
                </span>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleBotToggle}
                disabled={botStatus === "connecting"}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  botStatus === "connected"
                    ? "bg-red-500 hover:bg-red-600 text-white"
                    : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {botStatus === "connected" ? "Stop Bot" : 
                 botStatus === "connecting" ? "Menghubungkan..." : 
                 "Start Bot"}
              </button>
              <Link
                href="/setup"
                className="px-6 py-3 rounded-lg font-semibold border-2 border-gray-200 hover:border-green-500 transition-all"
              >
                Konfigurasi
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Total Pesan</span>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-xl">💬</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalMessages.toLocaleString()}</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Chat Aktif</span>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-xl">👥</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.activeChats}</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Command Digunakan</span>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-xl">⚡</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.commandsUsed}</div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Uptime</span>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-orange-600 text-xl">⏱️</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.uptime}</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Aktivitas Terbaru</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-0">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm">📱</span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.user}</p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link 
            href="/setup"
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:border-green-500 transition-all group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 transition-all">
              <span className="text-2xl group-hover:scale-110 transition-transform">⚙️</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Konfigurasi Bot</h3>
            <p className="text-gray-600">Atur API keys, nama bot, dan preferensi lainnya</p>
          </Link>

          <Link 
            href="/docs"
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:border-blue-500 transition-all group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-all">
              <span className="text-2xl group-hover:scale-110 transition-transform">📚</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Dokumentasi</h3>
            <p className="text-gray-600">Lihat daftar command dan cara penggunaan</p>
          </Link>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:border-purple-500 transition-all group cursor-pointer">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500 transition-all">
              <span className="text-2xl group-hover:scale-110 transition-transform">📊</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Statistik Lengkap</h3>
            <p className="text-gray-600">Lihat analitik dan laporan penggunaan bot</p>
          </div>
        </div>
      </div>
    </div>
  );
}
