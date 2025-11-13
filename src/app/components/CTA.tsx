export default function CTA() {
  return (
    <section
      id="cta"
      className="py-20 bg-gradient-to-r from-green-600 to-orange-500 text-white text-center rounded-t-3xl"
    >
      <div className="container mx-auto px-6 md:px-16">
        <h2 className="text-4xl font-bold mb-6">
          Siap Bikin Bisnismu Jalan Sendiri? 🚀
        </h2>
        <p className="text-lg mb-10 max-w-2xl mx-auto text-white/90">
          Kami bantu kamu membangun chatbot dan automation workflow  
          yang bisa balas pesan, kirim broadcast, dan integrasi ke sistem lain —  
          semuanya otomatis, tanpa ribet.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://wa.me/628xxxxxxxxxx"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-700 font-semibold px-8 py-3 rounded-full shadow-md hover:bg-green-50 transition"
          >
            Chat Sekarang
          </a>
          <a
            href="#services"
            className="border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition"
          >
            Lihat Paket
          </a>
        </div>
      </div>
    </section>
  )
}
