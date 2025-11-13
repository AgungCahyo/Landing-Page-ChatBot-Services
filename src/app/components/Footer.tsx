export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-6 md:px-16 grid md:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            🤖 Botify<span className="text-green-500">Works</span>
          </h3>
          <p className="text-gray-400 mb-6">
            Solusi chatbot & automation untuk bisnis modern.  
            Hemat waktu, naik omzet, dan kerja lebih cerdas.
          </p>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} BotifyWorks. All rights reserved.
          </p>
        </div>

        {/* Navigasi */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Navigasi</h4>
          <ul className="space-y-2">
            <li><a href="#services" className="hover:text-green-400">Layanan</a></li>
            <li><a href="#workflow" className="hover:text-green-400">Alur Kerja</a></li>
            <li><a href="#growth" className="hover:text-green-400">Rencana Growth</a></li>
            <li><a href="#cta" className="hover:text-green-400">Hubungi Kami</a></li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Kontak</h4>
          <ul className="space-y-2">
            <li>📍 Kudus, Indonesia</li>
            <li>📞 +62 812-3456-7890</li>
            <li>✉️ hello@botifyworks.id</li>
          </ul>
        </div>

        {/* Sosial Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Ikuti Kami</h4>
          <div className="flex gap-4">
            <a href="https://instagram.com/botifyworks" target="_blank" rel="noreferrer" className="hover:text-green-400 text-xl">
              🟢 IG
            </a>
            <a href="https://t.me/botifyworks" target="_blank" rel="noreferrer" className="hover:text-green-400 text-xl">
              💬 TG
            </a>
            <a href="https://wa.me/628xxxxxxx" target="_blank" rel="noreferrer" className="hover:text-green-400 text-xl">
              💚 WA
            </a>
          </div>
          <div className="mt-6">
            <a
              href="#"
              className="inline-block border border-green-500 text-green-400 px-4 py-2 rounded-full text-sm hover:bg-green-500 hover:text-white transition"
            >
              Jadi Partner / Reseller 🚀
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
