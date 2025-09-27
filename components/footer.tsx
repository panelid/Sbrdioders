import Link from "next/link"
import { BookOpen, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8" />
              <span className="text-xl font-bold">Panel Qur'an Akademi</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 leading-relaxed">
              Belajar Tahsin Al Qur'an untuk segala umur. Tanpa ribet dengan istilah tajwid, fokus pada praktik membaca
              yang benar sesuai kaidah tartil.
            </p>
            <div className="arabic-text text-lg font-semibold mb-2">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div>
            <p className="text-sm text-primary-foreground/70">
              "Dan bacalah Al-Qur'an itu dengan perlahan-lahan." (QS. Al-Muzzammil: 4)
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Menu Utama</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/tentang"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Tentang Tahsin
                </Link>
              </li>
              <li>
                <Link
                  href="/kelas"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Kelas & Jadwal
                </Link>
              </li>
              <li>
                <Link
                  href="/biaya"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Biaya & Fasilitas
                </Link>
              </li>
              <li>
                <Link
                  href="/pengajar"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Pengajar
                </Link>
              </li>
              <li>
                <Link
                  href="/testimoni"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Testimoni
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold mb-4">Kontak Kami</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span className="text-primary-foreground/80">+62 881-1337-893</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span className="text-primary-foreground/80">admin@panel.id</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <p className="text-primary-foreground/70">
              © 2025 Panel Qur'an Akademi. Semua hak dilindungi. Dibuat dengan ❤️ untuk umat Islam.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
