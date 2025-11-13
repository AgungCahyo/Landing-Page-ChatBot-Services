'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bot, Rocket, Handshake, Menu, X } from 'lucide-react'; // Menggunakan ikon dari Lucide React
import Image from 'next/image';

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false); // State untuk toggle mobile menu

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <section className="bg-linear-to-br from-green-500 to-white min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center py-6 px-6 md:px-16 bg-white/70 backdrop-blur-md shadow-sm fixed top-0 w-full z-50">
        <div className="flex items-center gap-2 text-2xl font-bold text-orange-600">
          <Bot size={32} className="text-orange-600" /> {/* Ganti emoji dengan ikon Bot */}
          <span>Botify</span>
          <span className="text-green-600">Works</span>
        </div>
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li><a href="#services" className="hover:text-green-600 transition">Layanan</a></li>
          <li><a href="#workflow" className="hover:text-green-600 transition">Alur</a></li>
          <li><a href="#growth" className="hover:text-green-600 transition">Growth</a></li>
          <li><a href="#contact" className="hover:text-green-600 transition">Kontak</a></li>
        </ul>
        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link href="#" className="hidden md:block bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6 py-2 transition">
          Konsultasi Gratis
        </Link>
      </nav>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/70 backdrop-blur-md shadow-lg border-t fixed top-[80px] w-full z-40">
          <nav className="px-6 py-4 flex flex-col space-y-4 text-gray-700 font-medium">
            <a href="#services" className="hover:text-green-600 transition" onClick={toggleMenu}>Layanan</a>
            <a href="#workflow" className="hover:text-green-600 transition" onClick={toggleMenu}>Alur</a>
            <a href="#growth" className="hover:text-green-600 transition" onClick={toggleMenu}>Growth</a>
            <a href="#contact" className="hover:text-green-600 transition" onClick={toggleMenu}>Kontak</a>
            <Link href="#" className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6 py-2 text-center transition" onClick={toggleMenu}>
              Konsultasi Gratis
            </Link>
          </nav>
        </div>
      )}

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between flex-1 px-6 md:px-16 pt-32 md:pt-40 gap-12">
        {/* Text */}
        <div className="max-w-lg space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Buat <span className="text-green-600">Chatbot & Automation</span>  
            <br /> yang Bikin Bisnismu Jalan Sendiri <Rocket size={32} className="inline text-orange-600" /> {/* Ganti emoji dengan ikon Rocket */}
          </h1>
          <p className="text-gray-600 text-lg">
            Dari auto balas WhatsApp, broadcast pesan, sampai workflow otomatis.
            Semua bisa dikustom sesuai kebutuhan bisnismu.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2 transition">
              Lihat Paket
            </Link>
            <Link href="#" className="border border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-full px-6 py-2 transition">
              Demo Dashboard
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative w-full md:w-1/2 flex justify-center">
          <Image
            width={800}
            height={800}
            src="/hero-image.jpg"
            alt="Chatbot Automation"
            className="w-[90%] max-w-md drop-shadow-lg"
          />
          <div className="absolute -bottom-4 -left-6 bg-orange-100 px-4 py-2 rounded-lg text-orange-700 font-semibold shadow flex items-center gap-2">
            <Handshake size={20} className="text-orange-700" /> {/* Ganti emoji dengan ikon Handshake */}
            +100 Bisnis Aktif
          </div>
        </div>
      </div>
    </section>
  );
}
