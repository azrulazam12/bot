"use client";

import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalMessages: 0,
    totalUsers: 0,
    totalGroups: 0,
    botStatus: "offline",
    uptime: "0h 0m",
  });

  useEffect(() => {
    // Simulate fetching stats
    const fetchStats = async () => {
      // In production, fetch from API
      setStats({
        totalMessages: 1247,
        totalUsers: 89,
        totalGroups: 12,
        botStatus: "online",
        uptime: "2h 34m",
      });
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    {
      title: "Total Pesan",
      value: stats.totalMessages.toLocaleString(),
      icon: "💬",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Total Pengguna",
      value: stats.totalUsers.toLocaleString(),
      icon: "👥",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "Total Grup",
      value: stats.totalGroups.toLocaleString(),
      icon: "👨‍👩‍👧‍👦",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      title: "Uptime",
      value: stats.uptime,
      icon: "⏱️",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Selamat datang di panel admin WhatsApp Bot
        </p>
      </div>

      {/* Bot Status Banner */}
      <div className={`mb-8 p-6 rounded-2xl ${
        stats.botStatus === "online" 
          ? "bg-gradient-to-r from-green-500 to-emerald-600" 
          : "bg-gradient-to-r from-red-500 to-rose-600"
      } text-white shadow-lg`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">Status Bot</h2>
              <p className="text-white/90">
                Bot sedang {stats.botStatus === "online" ? "aktif" : "tidak aktif"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`h-3 w-3 rounded-full ${
              stats.botStatus === "online" ? "bg-white animate-pulse" : "bg-white/50"
            }`}></div>
            <span className="font-semibold uppercase text-sm">
              {stats.botStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden"
          >
            <div className={`h-2 bg-gradient-to-r ${card.color}`}></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`h-12 w-12 ${card.bgColor} rounded-xl flex items-center justify-center`}>
                  <span className="text-2xl">{card.icon}</span>
                </div>
              </div>
              <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">
                {card.title}
              </h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Pesan Terbaru
          </h3>
          <div className="space-y-4">
            {[
              { user: "User 1", message: "Halo bot!", time: "2 menit lalu" },
              { user: "User 2", message: ".menu", time: "5 menit lalu" },
              { user: "User 3", message: ".sticker", time: "10 menit lalu" },
              { user: "User 4", message: ".ytmp3 ...", time: "15 menit lalu" },
            ].map((msg, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <div className="h-10 w-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {msg.user.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {msg.user}
                    </p>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {msg.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {msg.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl hover:shadow-md transition-all duration-200 text-left">
              <div className="text-2xl mb-2">🔄</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Restart Bot
              </div>
            </button>
            <button className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-xl hover:shadow-md transition-all duration-200 text-left">
              <div className="text-2xl mb-2">📊</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                View Stats
              </div>
            </button>
            <button className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl hover:shadow-md transition-all duration-200 text-left">
              <div className="text-2xl mb-2">💬</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Broadcast
              </div>
            </button>
            <button className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 rounded-xl hover:shadow-md transition-all duration-200 text-left">
              <div className="text-2xl mb-2">⚙️</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Settings
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
