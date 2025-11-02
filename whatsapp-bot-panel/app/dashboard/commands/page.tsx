"use client";

import { useState } from "react";

interface Command {
  category: string;
  commands: {
    name: string;
    description: string;
    usage: string;
    status: "active" | "inactive";
  }[];
}

export default function CommandsPage() {
  const [commands] = useState<Command[]>([
    {
      category: "Download",
      commands: [
        {
          name: ".ytmp3",
          description: "Download audio dari YouTube",
          usage: ".ytmp3 [url]",
          status: "active",
        },
        {
          name: ".ytmp4",
          description: "Download video dari YouTube",
          usage: ".ytmp4 [url]",
          status: "active",
        },
        {
          name: ".ig",
          description: "Download foto/video Instagram",
          usage: ".ig [url]",
          status: "active",
        },
        {
          name: ".fb",
          description: "Download video Facebook",
          usage: ".fb [url]",
          status: "active",
        },
      ],
    },
    {
      category: "Fun",
      commands: [
        {
          name: ".say",
          description: "Bot akan mengulangi teks yang dikirim",
          usage: ".say [text]",
          status: "active",
        },
        {
          name: ".bucin",
          description: "Kata-kata bucin random",
          usage: ".bucin",
          status: "active",
        },
        {
          name: ".gombal",
          description: "Kata-kata gombal random",
          usage: ".gombal",
          status: "active",
        },
        {
          name: ".puisi",
          description: "Puisi random",
          usage: ".puisi",
          status: "active",
        },
      ],
    },
    {
      category: "Tools",
      commands: [
        {
          name: ".sticker",
          description: "Membuat sticker dari gambar",
          usage: ".sticker [reply image]",
          status: "active",
        },
        {
          name: ".ocr",
          description: "Extract text dari gambar",
          usage: ".ocr [reply image]",
          status: "active",
        },
        {
          name: ".shortlink",
          description: "Membuat short link",
          usage: ".shortlink [url]",
          status: "active",
        },
      ],
    },
    {
      category: "Edukasi",
      commands: [
        {
          name: ".quran",
          description: "Al-Qur'an per surah",
          usage: ".quran [nomor surah]",
          status: "active",
        },
        {
          name: ".brainly",
          description: "Cari jawaban di Brainly",
          usage: ".brainly [pertanyaan]",
          status: "active",
        },
        {
          name: ".wiki",
          description: "Cari di Wikipedia",
          usage: ".wiki [query]",
          status: "active",
        },
        {
          name: ".kbbi",
          description: "Cari kata di KBBI",
          usage: ".kbbi [kata]",
          status: "active",
        },
      ],
    },
    {
      category: "Picture",
      commands: [
        {
          name: ".cecan",
          description: "Random foto cecan",
          usage: ".cecan",
          status: "active",
        },
        {
          name: ".anime",
          description: "Random foto anime",
          usage: ".anime",
          status: "active",
        },
        {
          name: ".wallpaper",
          description: "Random wallpaper",
          usage: ".wallpaper",
          status: "active",
        },
      ],
    },
    {
      category: "Others",
      commands: [
        {
          name: ".jadwalsholat",
          description: "Jadwal sholat berdasarkan kota",
          usage: ".jadwalsholat [kota]",
          status: "active",
        },
        {
          name: ".covid",
          description: "Info COVID-19",
          usage: ".covid",
          status: "active",
        },
        {
          name: ".cuaca",
          description: "Info cuaca",
          usage: ".cuaca [kota]",
          status: "active",
        },
      ],
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCommands = commands.filter((cat) => {
    if (selectedCategory && cat.category !== selectedCategory) return false;
    if (searchTerm) {
      return cat.commands.some(
        (cmd) =>
          cmd.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cmd.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return true;
  });

  const totalCommands = commands.reduce((sum, cat) => sum + cat.commands.length, 0);
  const activeCommands = commands.reduce(
    (sum, cat) => sum + cat.commands.filter((cmd) => cmd.status === "active").length,
    0
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Bot Commands
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Daftar lengkap perintah bot yang tersedia
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">⚡</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Total Commands</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalCommands}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">✅</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Active</h3>
          </div>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{activeCommands}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">📁</span>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Categories</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{commands.length}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari command..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
              🔍
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === null
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              All
            </button>
            {commands.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedCategory === cat.category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Commands List */}
      <div className="space-y-6">
        {filteredCommands.map((category) => (
          <div
            key={category.category}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">{category.category}</h2>
              <p className="text-blue-100 text-sm">
                {category.commands.length} commands available
              </p>
            </div>

            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {category.commands.map((cmd, idx) => (
                <div
                  key={idx}
                  className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <code className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-lg font-mono text-sm font-semibold">
                          {cmd.name}
                        </code>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            cmd.status === "active"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                          }`}
                        >
                          {cmd.status}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mb-2">
                        {cmd.description}
                      </p>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          Usage:
                        </span>
                        <code className="text-sm bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 px-2 py-1 rounded font-mono">
                          {cmd.usage}
                        </code>
                      </div>
                    </div>
                    <button className="ml-4 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition">
                      Test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
