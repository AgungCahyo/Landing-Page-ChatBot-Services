export default function Services() {
  const services = [
    {
      title: 'Auto Reply WhatsApp',
      desc: 'Balas pesan pelanggan otomatis pakai kata kunci, katalog, dan jam aktif bisnis.',
      price: 'Mulai Rp350.000',
      image: '/auto-reply.jpg',
    },
    {
      title: 'Broadcast & Reminder',
      desc: 'Kirim pesan promo, pengingat jadwal, atau follow-up otomatis ke semua pelanggan.',
      price: 'Mulai Rp500.000',
      image: '/broadcast.jpg',
    },
    {
      title: 'Automation Workflow (n8n)',
      desc: 'Bikin sistem auto-posting, auto-report, atau sinkron data antar platform.',
      price: 'Mulai Rp700.000',
      image: '/workflow.jpg',
    },
  ]

  return (
    <section id="popular" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-orange-600">
          Automation Favorit Client Kami ⚙️
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-green-50 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-green-700 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-4">{service.desc}</p>
                <p className="text-orange-600 font-medium">{service.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
