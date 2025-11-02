"use client";

import { useState } from "react";

interface Message {
  id: number;
  sender: string;
  phone: string;
  message: string;
  time: string;
  type: "text" | "image" | "video" | "audio";
  isGroup: boolean;
}

export default function MessagesPage() {
  const [messages] = useState<Message[]>([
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
    {
      id: 3,
      sender: "Grup Developer",
      phone: "6281234567892",
      message: ".sticker",
      time: "10:35 AM",
      type: "text",
      isGroup: true,
    },
    {
      id: 4,
      sender: "Budi Santoso",
      phone: "6281234567893",
      message: ".ytmp3 https://youtube.com/watch?v=...",
      time: "10:40 AM",
      type: "text",
      isGroup: false,
    },
    {
      id: 5,
      sender: "Dewi Lestari",
      phone: "6281234567894",
      message: "Terima kasih bot!",
      time: "10:45 AM",
      type: "text",
      isGroup: false,
    },
  ]);

  const [filter, setFilter] = useState<"all" | "private" | "group">("all");

  const filteredMessages = messages.filter((msg) => {
    if (filter === "all") return true;
    if (filter === "private") return !msg.isGroup;
    if (filter === "group") return msg.isGroup;
    return true;
  });

  const getMessageIcon = (type: string) => {
    switch (type) {
      case "image":
        return "🖼️";
      case "video":
        return "🎥";
      case "audio":
        return "🎵";
      default:
        return "💬";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Messages Monitor
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor semua pesan yang masuk ke bot
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">💬</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Total Pesan</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">1,247</p>
          <p className="text-sm text-green-600 dark:text-green-400 mt-1">+12% dari kemarin</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">👤</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pesan Pribadi</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">892</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">71% dari total</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">👥</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pesan Grup</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">355</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">29% dari total</p>
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        {/* Filter Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === "all"
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setFilter("private")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === "private"
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              Pribadi
            </button>
            <button
              onClick={() => setFilter("group")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === "group"
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              Grup
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
            >
              <div className="flex items-start space-x-4">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {msg.sender.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                        {msg.sender}
                      </h4>
                      {msg.isGroup && (
                        <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs rounded-full">
                          Grup
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {msg.time}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {msg.phone}
                  </p>
                  <div className="flex items-start space-x-2">
                    <span className="text-lg">{getMessageIcon(msg.type)}</span>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {msg.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Menampilkan 1-5 dari 1,247 pesan
            </p>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
