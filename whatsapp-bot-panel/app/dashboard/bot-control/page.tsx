"use client";

import { useState } from "react";

export default function BotControlPage() {
  const [botStatus, setBotStatus] = useState<"online" | "offline" | "loading">("online");
  const [logs, setLogs] = useState([
    { time: "10:30:45", type: "info", message: "Bot started successfully" },
    { time: "10:31:12", type: "success", message: "Connected to WhatsApp" },
    { time: "10:32:05", type: "info", message: "Received message from User 1" },
    { time: "10:33:20", type: "warning", message: "Rate limit warning" },
  ]);

  const handleStartBot = async () => {
    setBotStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setBotStatus("online");
      setLogs([...logs, { 
        time: new Date().toLocaleTimeString(), 
        type: "success", 
        message: "Bot started successfully" 
      }]);
    }, 2000);
  };

  const handleStopBot = async () => {
    setBotStatus("loading");
    setTimeout(() => {
      setBotStatus("offline");
      setLogs([...logs, { 
        time: new Date().toLocaleTimeString(), 
        type: "info", 
        message: "Bot stopped" 
      }]);
    }, 2000);
  };

  const handleRestartBot = async () => {
    setBotStatus("loading");
    setTimeout(() => {
      setBotStatus("online");
      setLogs([...logs, { 
        time: new Date().toLocaleTimeString(), 
        type: "success", 
        message: "Bot restarted successfully" 
      }]);
    }, 3000);
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-green-600 dark:text-green-400";
      case "error":
        return "text-red-600 dark:text-red-400";
      case "warning":
        return "text-yellow-600 dark:text-yellow-400";
      default:
        return "text-blue-600 dark:text-blue-400";
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Bot Control
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Kelola status dan operasi bot WhatsApp
        </p>
      </div>

      {/* Status Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`h-16 w-16 rounded-2xl flex items-center justify-center ${
              botStatus === "online" 
                ? "bg-green-100 dark:bg-green-900/30" 
                : botStatus === "offline"
                ? "bg-red-100 dark:bg-red-900/30"
                : "bg-yellow-100 dark:bg-yellow-900/30"
            }`}>
              <span className="text-3xl">🤖</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Bot Status
              </h2>
              <div className="flex items-center space-x-2 mt-1">
                <div className={`h-3 w-3 rounded-full ${
                  botStatus === "online" 
                    ? "bg-green-500 animate-pulse" 
                    : botStatus === "offline"
                    ? "bg-red-500"
                    : "bg-yellow-500 animate-pulse"
                }`}></div>
                <span className={`font-semibold uppercase text-sm ${
                  botStatus === "online" 
                    ? "text-green-600 dark:text-green-400" 
                    : botStatus === "offline"
                    ? "text-red-600 dark:text-red-400"
                    : "text-yellow-600 dark:text-yellow-400"
                }`}>
                  {botStatus}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={handleStartBot}
            disabled={botStatus === "online" || botStatus === "loading"}
            className="flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span className="text-xl">▶️</span>
            <span>Start Bot</span>
          </button>

          <button
            onClick={handleStopBot}
            disabled={botStatus === "offline" || botStatus === "loading"}
            className="flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span className="text-xl">⏹️</span>
            <span>Stop Bot</span>
          </button>

          <button
            onClick={handleRestartBot}
            disabled={botStatus === "loading"}
            className="flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span className="text-xl">🔄</span>
            <span>Restart Bot</span>
          </button>
        </div>
      </div>

      {/* Bot Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">⏱️</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Uptime</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">2h 34m</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Since last restart</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">💾</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Memory</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">245 MB</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Current usage</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-2xl">📡</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Connection</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">Stable</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">WhatsApp connection</p>
        </div>
      </div>

      {/* Logs */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Bot Logs
          </h3>
          <button className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition">
            Clear Logs
          </button>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 h-96 overflow-y-auto font-mono text-sm">
          {logs.map((log, idx) => (
            <div key={idx} className="mb-2">
              <span className="text-gray-500">[{log.time}]</span>{" "}
              <span className={getLogColor(log.type)}>[{log.type.toUpperCase()}]</span>{" "}
              <span className="text-gray-300">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
