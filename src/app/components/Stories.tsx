import Image from "next/image"

export default function Stories() {
  const stats = [
    { label: 'Proyek Selesai', value: '120+' },
    { label: 'Klien Aktif', value: '45+' },
    { label: 'Integrasi Terhubung', value: '60+' },
  ]

  return (
    <section id="stories" className="py-20 bg-gradient-to-br from-green-50 to-orange-50">
      <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-12">
        {/* Gambar */}
        <div className="md:w-1/2 relative">
          <Image
            width={20}
            height={20}
            src="/team-work.jpg"
            alt="Team working"
            className="rounded-2xl shadow-lg w-full"
          />
          <div className="absolute -bottom-4 -left-6 bg-white px-4 py-2 rounded-lg shadow text-green-700 font-semibold">
            5+ Tahun Pengalaman
          </div>
        </div>

        {/* Teks */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold text-orange-600">
            Cerita Kami Bersama Klien 💬
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Setiap bisnis punya cara unik untuk berkembang.  
            Kami bantu mereka membangun sistem yang bisa bekerja otomatis —
            dari chatbot WhatsApp, hingga workflow terintegrasi lintas platform.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-8">
            {stats.map((item, i) => (
              <div key={i} className="text-center">
                <h3 className="text-2xl font-bold text-green-600">{item.value}</h3>
                <p className="text-gray-700 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
