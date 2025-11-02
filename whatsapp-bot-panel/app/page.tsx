"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("features");

  const features = [
    {
      category: "Download",
      items: ["YouTube Music & Video", "Instagram", "Facebook", "Twitter"]
    },
    {
      category: "Fun",
      items: ["Puisi", "Cerpen", "Gombal", "Kata Receh", "Family 100"]
    },
    {
      category: "Game",
      items: ["Tebak Gambar", "Truth or Dare", "Kerang Ajaib"]
    },
    {
      category: "Edukasi",
      items: ["Al-Qur'an", "Brainly", "Wikipedia", "KBBI", "Fakta"]
    },
    {
      category: "Tools",
      items: ["Stiker", "OCR", "Instagram Stalker", "Shortlink"]
    },
    {
      category: "Picture",
      items: ["Anime", "Wallpaper", "Quotes", "Meme"]
    }
  ];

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
              <Link href="/dashboard" className="text-gray-700 hover:text-green-600 transition-colors">
                Dashboard
              </Link>
              <Link href="/setup" className="text-gray-700 hover:text-green-600 transition-colors">
                Setup
              </Link>
              <Link href="/docs" className="text-gray-700 hover:text-green-600 transition-colors">
                Dokumentasi
              </Link>
            </div>
            <Link 
              href="/dashboard"
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all"
            >
              Mulai Sekarang
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Panel Bot WhatsApp
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
              Terlengkap & Mudah
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Kelola bot WhatsApp Anda dengan mudah. Fitur lengkap, setup cepat, dan interface yang user-friendly.
            Sempurna untuk automasi WhatsApp bisnis atau personal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/setup"
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl"
            >
              Setup Bot Sekarang
            </Link>
            <Link 
              href="/dashboard"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-200 hover:border-green-500 transition-all"
            >
              Lihat Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
            <div className="text-gray-600">Fitur Tersedia</div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="text-4xl font-bold text-emerald-600 mb-2">24/7</div>
            <div className="text-gray-600">Bot Aktif</div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">Easy</div>
            <div className="text-gray-600">Setup Mudah</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Fitur Lengkap</h2>
          <p className="text-xl text-gray-600">
            Bot WhatsApp dengan berbagai fitur untuk kebutuhan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center text-white text-sm mr-3">
                  {feature.category.charAt(0)}
                </span>
                {feature.category}
              </h3>
              <ul className="space-y-2">
                {feature.items.map((item, idx) => (
                  <li key={idx} className="text-gray-600 flex items-center">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Cara Kerja</h2>
          <p className="text-xl text-gray-600">
            Setup bot WhatsApp Anda dalam 3 langkah mudah
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Konfigurasi</h3>
            <p className="text-gray-600">
              Atur nama bot, API keys, dan preferensi lainnya melalui panel
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Scan QR Code</h3>
            <p className="text-gray-600">
              Hubungkan WhatsApp Anda dengan scan QR code yang muncul
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Bot Aktif</h3>
            <p className="text-gray-600">
              Bot siap digunakan! Monitor dan kelola melalui dashboard
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Siap Memulai?</h2>
          <p className="text-xl mb-8 opacity-90">
            Setup bot WhatsApp Anda sekarang dan nikmati semua fiturnya
          </p>
          <Link 
            href="/setup"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all"
          >
            Mulai Setup Bot
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>© 2025 WhatsApp Bot Panel. Dibuat dengan ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
