import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          AUTOWA.ID
        </Link>
        <nav className="hidden md:flex space-x-6">
          <Link href="#services" className="text-gray-700 hover:text-blue-600">Layanan</Link>
          <Link href="#workflow" className="text-gray-700 hover:text-blue-600">Alur Kerja</Link>
          <Link href="#growth" className="text-gray-700 hover:text-blue-600">Growth</Link>
          <Link href="#contact" className="text-gray-700 hover:text-blue-600">Kontak</Link>
        </nav>
        <button className="md:hidden">☰</button> {/* Tambahkan mobile menu jika perlu */}
      </div>
    </header>
  )
}