"use client";

import { useState } from "react";

interface Group {
  id: number;
  name: string;
  members: number;
  messageCount: number;
  lastActive: string;
  status: "active" | "inactive";
}

export default function GroupsPage() {
  const [groups] = useState<Group[]>([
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
    {
      id: 3,
      name: "Teman Kuliah",
      members: 45,
      messageCount: 567,
      lastActive: "1 jam lalu",
      status: "active",
    },
    {
      id: 4,
      name: "Keluarga Besar",
      members: 23,
      messageCount: 234,
      lastActive: "3 jam lalu",
      status: "inactive",
    },
    {
      id: 5,
      name: "Tim Project",
      members: 12,
      messageCount: 156,
      lastActive: "1 hari lalu",
      status: "inactive",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeGroups = groups.filter((g) => g.status === "active").length;
  const totalMembers = groups.reduce((sum, g) => sum + g.members, 0);
  const totalMessages = groups.reduce((sum, g) => sum + g.messageCount, 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Groups Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Kelola grup yang menggunakan bot
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">👨‍👩‍👧‍👦</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Total Groups</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{groups.length}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">✅</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Active Groups</h3>
          </div>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{activeGroups}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">👥</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Total Members</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalMembers}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">💬</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Total Messages</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalMessages}</p>
        </div>
      </div>

      {/* Groups List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        {/* Search Bar */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari nama grup..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
              🔍
            </span>
          </div>
        </div>

        {/* Groups Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-600"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl">
                  👥
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    group.status === "active"
                      ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                      : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {group.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 truncate">
                {group.name}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Members</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {group.members}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Messages</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {group.messageCount}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Last Active</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {group.lastActive}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                  View
                </button>
                <button className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-500 transition">
                  Leave
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Menampilkan {filteredGroups.length} dari {groups.length} groups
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
