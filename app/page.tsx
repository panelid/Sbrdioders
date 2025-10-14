import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Award, Heart, Star, MessageCircle, Volume2, Lightbulb } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wifi, ShieldCheck, Zap, Headphones } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Tabs defaultValue="myrepublic" className="w-full">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
            <TabsTrigger value="myrepublic">MyRepublic</TabsTrigger>
            <TabsTrigger value="quran">Qur'an Akademi</TabsTrigger>
            <TabsTrigger value="domain">Domain Profesional</TabsTrigger>
            <TabsTrigger value="crypto">Crypto Asset</TabsTrigger>
          </TabsList>

          {/* Tab 1: Sales WiFi MyRepublic */}
          <TabsContent value="myrepublic">
            <section className="py-10">
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                  Internet Rumah Fiber Cepat MyRepublic
                </h1>
                <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
                  Nikmati internet stabil untuk streaming, gaming, dan WFH. Jaringan fiber dengan kecepatan konsisten
                  dan layanan andal. Pesan hari ini, pemasangan mudah!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <Wifi className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Koneksi Cepat & Stabil</h3>
                    <p className="text-sm text-muted-foreground">
                      Fiber optik dengan latensi rendah untuk aktivitas harian dan hiburan.
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <Zap className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Cocok untuk Streaming & Gaming</h3>
                    <p className="text-sm text-muted-foreground">
                      Kecepatan stabil, pengalaman lancar tanpa buffering yang mengganggu.
                    </p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <ShieldCheck className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Layanan Andal</h3>
                    <p className="text-sm text-muted-foreground">
                      Dukungan pelanggan yang responsif dan paket sesuai kebutuhan rumah.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-primary/10 rounded-lg p-6 mt-8">
                <h3 className="text-xl font-bold text-primary mb-3">Tanyakan Paket & Ketersediaan</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Konsultasikan paket terbaik untuk kebutuhan Anda. Kami bantu proses pendaftaran resmi MyRepublic.
                </p>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="https://wa.me/62859106789023?text=Halo, saya ingin info paket MyRepublic & cek coverage alamat">
                    Pesan via WhatsApp
                  </Link>
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Catatan: Landing ini bukan situs resmi MyRepublic. Informasi paket mengacu praktik umum layanan fiber
                  di Indonesia.
                </p>
              </div>
            </section>
          </TabsContent>

          {/* Tab 2: Panel Qur'an Akademi */}
          <TabsContent value="quran">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 islamic-pattern">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto">
                  <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                    <span className="text-primary">Panel Qur'an Akademi</span>
                  </h1>
                  <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance">
                    Belajar Tahsin Segala Umur - Tanpa Ribet dengan Istilah Tajwid
                  </p>
                  <div className="arabic-text text-2xl md:text-3xl font-bold text-primary mb-6">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div>
                  <p className="text-lg text-muted-foreground mb-8">
                    "Dan bacalah Al-Qur'an itu dengan perlahan-lahan." (QS. Al-Muzzammil: 4)
                  </p>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                    <Link href="https://wa.me/628811337893?text=Assalamu'alaikum, saya ingin mendaftar kelas Tahsin Al Qur'an">
                      Daftar Sekarang via WhatsApp
                    </Link>
                  </Button>
                </div>
              </div>
            </section>

            {/* Faidah & Keutamaan */}
            <section className="py-20 bg-primary/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                    Faidah & Keutamaan Belajar Al Qur'an
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {/* HR. Bukhari */}
                    <Card className="p-6 bg-card shadow-lg">
                      <CardContent className="pt-6">
                        <Lightbulb className="h-10 w-10 text-primary mx-auto mb-4" />
                        <div className="arabic-text text-lg font-bold text-primary mb-3">
                          خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 italic">
                          "Sebaik-baik kalian adalah orang yang belajar Al-Qur'an dan mengajarkannya"
                        </p>
                        <p className="text-xs text-muted-foreground">(HR. Bukhari)</p>
                      </CardContent>
                    </Card>

                    {/* HR. Tirmidzi */}
                    <Card className="p-6 bg-card shadow-lg">
                      <CardContent className="pt-6">
                        <Star className="h-10 w-10 text-primary mx-auto mb-4" />
                        <div className="arabic-text text-lg font-bold text-primary mb-3">
                          مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 italic">
                          "Barangsiapa membaca satu huruf dari kitab Allah, maka baginya satu kebaikan, dan satu
                          kebaikan itu dibalas dengan sepuluh kali lipatnya"
                        </p>
                        <p className="text-xs text-muted-foreground">(HR. Tirmidzi)</p>
                      </CardContent>
                    </Card>

                    {/* HR. Muslim */}
                    <Card className="p-6 bg-card shadow-lg">
                      <CardContent className="pt-6">
                        <Award className="h-10 w-10 text-primary mx-auto mb-4" />
                        <div className="arabic-text text-lg font-bold text-primary mb-3">
                          اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 italic">
                          "Bacalah Al-Qur'an, karena sesungguhnya ia akan datang pada hari kiamat sebagai pemberi
                          syafa'at bagi para pembacanya"
                        </p>
                        <p className="text-xs text-muted-foreground">(HR. Muslim)</p>
                      </CardContent>
                    </Card>

                    {/* HR. Bukhari & Muslim */}
                    <Card className="p-6 bg-card shadow-lg">
                      <CardContent className="pt-6">
                        <Heart className="h-10 w-10 text-primary mx-auto mb-4" />
                        <div className="arabic-text text-lg font-bold text-primary mb-3">
                          وَالَّذِي يَقْرَأُ الْقُرْآنَ وَهُوَ مَاهِرٌ بِهِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 italic">
                          "Dan orang yang membaca Al-Qur'an sedang ia mahir membacanya, maka ia bersama para malaikat
                          yang mulia lagi taat"
                        </p>
                        <p className="text-xs text-muted-foreground">(HR. Bukhari & Muslim)</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </section>

            {/* Al-Fatihah */}
            <section className="py-20 bg-destructive/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                    Pentingnya Membaca Al Fatihah dengan Benar
                  </h2>

                  <div className="bg-card p-8 rounded-lg shadow-lg mb-8">
                    <div className="arabic-text text-xl md:text-2xl font-bold text-primary mb-4">
                      لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ
                    </div>
                    <p className="text-lg text-muted-foreground mb-4 italic">
                      "Tidak ada shalat bagi orang yang tidak membaca Fatihatul Kitab (Al Fatihah)"
                    </p>
                    <p className="text-sm text-muted-foreground">(HR. Bukhari dan Muslim)</p>
                  </div>

                  <div className="bg-primary/10 rounded-lg p-8 mb-8">
                    <h3 className="text-2xl font-bold text-primary mb-4">Sudah Benarkah Al Fatihah Kita?</h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      Al Fatihah adalah rukun shalat yang wajib dibaca dengan benar. Kesalahan dalam membaca Al Fatihah
                      dapat mempengaruhi keabsahan shalat kita.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <div className="flex items-center space-x-2 text-primary">
                        <Volume2 className="h-6 w-6" />
                        <span className="font-semibold">Kirimkan Voice Note Al Fatihah Anda</span>
                      </div>
                      <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                        <Link href="https://wa.me/628811337893?text=Assalamu'alaikum, saya ingin mengirim voice note bacaan Al Fatihah saya untuk dikoreksi">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Kirim Voice Note
                        </Link>
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Kami akan koreksi bacaan Al Fatihah Anda secara gratis. Menunggu giliran sesuai antrian.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Keunggulan Section */}
            <section className="py-20 bg-secondary/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    Mengapa Memilih Kelas Tahsin Kami?
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Metode pembelajaran yang mudah dipahami dengan pengajar berpengalaman
                  </p>
                </div>

                <Tabs defaultValue="mudah-dipahami" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="mudah-dipahami" className="bg-card hover:bg-card/80">
                      <BookOpen className="h-6 w-6 mr-2" />
                      Mudah Dipahami
                    </TabsTrigger>
                    <TabsTrigger value="pengajar-berpengalaman" className="bg-card hover:bg-card/80">
                      <Users className="h-6 w-6 mr-2" />
                      Pengajar Berpengalaman
                    </TabsTrigger>
                    <TabsTrigger value="jadwal-fleksibel" className="bg-card hover:bg-card/80">
                      <Wifi className="h-6 w-6 mr-2" />
                      Jadwal Fleksibel
                    </TabsTrigger>
                    <TabsTrigger value="pembelajaran-1-on-1" className="bg-card hover:bg-card/80">
                      <Headphones className="h-6 w-6 mr-2" />
                      Pembelajaran 1 on 1
                    </TabsTrigger>
                    <TabsTrigger value="sesuai-standar-sanad" className="bg-card hover:bg-card/80">
                      <ShieldCheck className="h-6 w-6 mr-2" />
                      Sesuai Standar Sanad
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="mudah-dipahami">
                    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-3">Mudah Dipahami</h3>
                        <p className="text-muted-foreground">
                          Metode pembelajaran praktis tanpa ribet dengan istilah tajwid yang rumit
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="pengajar-berpengalaman">
                    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-3">Pengajar Berpengalaman</h3>
                        <p className="text-muted-foreground">
                          Lulusan pesantren dengan sanad bacaan yang bersambung hingga Rasulullah ﷺ
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="jadwal-fleksibel">
                    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <Wifi className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-3">Jadwal Fleksibel</h3>
                        <p className="text-muted-foreground">
                          Waktu pembelajaran yang dapat disesuaikan dengan kesibukan Anda
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="pembelajaran-1-on-1">
                    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <Headphones className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-3">Pembelajaran 1 on 1</h3>
                        <p className="text-muted-foreground">
                          Belajar secara personal via video call untuk hasil yang maksimal
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="sesuai-standar-sanad">
                    <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <ShieldCheck className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-3">Sesuai Standar Sanad</h3>
                        <p className="text-muted-foreground">
                          Pembelajaran sesuai kaidah tahsin yang benar dan standar sanad yang terpercaya
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>

                <div className="mt-16 text-center">
                  <div className="bg-primary/10 rounded-lg p-8 max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold text-primary mb-6">Pelajari Lebih Lanjut</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">📅 Jadwal Fleksibel</h4>
                        <p className="text-muted-foreground text-sm">
                          Kami memahami kesibukan Anda. Jadwal pembelajaran dapat disesuaikan dengan waktu luang Anda,
                          baik pagi, siang, sore, atau malam hari.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">🎥 Pembelajaran 1 on 1 via Video Call</h4>
                        <p className="text-muted-foreground text-sm">
                          Setiap sesi pembelajaran dilakukan secara personal melalui video call, sehingga pengajar dapat
                          fokus pada perbaikan bacaan Anda secara detail.
                        </p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                        <Link href="https://wa.me/628811337893?text=Assalamu'alaikum, saya ingin mengetahui lebih detail tentang kelas Tahsin dan jadwal yang tersedia">
                          Hubungi via WhatsApp untuk Info Lengkap
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Motivasi Section */}
            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                    Jangan Tunda Lagi Belajar Al Qur'an
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <Card className="p-6 bg-destructive/5 border-destructive/20">
                      <CardContent className="pt-6">
                        <Heart className="h-8 w-8 text-destructive mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-3 text-destructive">Penyesalan yang Mendalam</h3>
                        <p className="text-sm text-muted-foreground">
                          Malu saat tadarus bersama, tidak bisa ikut syafa'at Al Qur'an, menunda-nunda hingga ajal
                          datang
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="p-6 bg-primary/5 border-primary/20">
                      <CardContent className="pt-6">
                        <Star className="h-8 w-8 text-primary mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-3 text-primary">Pahala Tanpa Putus</h3>
                        <p className="text-sm text-muted-foreground">
                          Meluangkan 30 menit seminggu bisa jadi pintu pahala tanpa putus. Kesibukan dunia jangan jadi
                          alasan
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-primary/10 rounded-lg p-8 mb-8">
                    <blockquote className="text-lg md:text-xl text-foreground font-medium italic mb-4">
                      "Kesibukan dunia sering jadi alasan, padahal meluangkan 30 menit seminggu bisa jadi pintu pahala
                      tanpa putus."
                    </blockquote>
                  </div>

                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                    <Link href="https://wa.me/628811337893?text=Assalamu'alaikum, saya ingin mengetahui lebih lanjut tentang kelas Tahsin">
                      Mulai Belajar Sekarang
                    </Link>
                  </Button>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary text-primary-foreground">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Mulai Perjalanan Tahsin Anda Hari Ini</h2>
                <p className="text-xl mb-4 text-primary-foreground/90">
                  Bergabunglah dengan ribuan murid yang telah merasakan manfaat belajar tahsin
                </p>
                <p className="text-lg mb-8 text-primary-foreground/80">
                  Sistem pembayaran: <span className="font-semibold">Infaq semampunya</span>
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  >
                    <Link href="https://wa.me/628811337893?text=Assalamu'alaikum, saya ingin mendaftar kelas Tahsin Al Qur'an">
                      Daftar via WhatsApp
                    </Link>
                  </Button>
                </div>
              </div>
            </section>
          </TabsContent>

          {/* Tab 3: Domain Name Profesional */}
          <TabsContent value="domain">
            <section className="py-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Domain Name Profesional</h2>
                <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
                  Bangun kredibilitas bisnis dengan nama domain yang profesional. Dapatkan saran nama, ekstensi terbaik
                  (.com, .id, dll), dan konfigurasi email bisnis.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <BookOpen className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Brand yang Kuat</h3>
                    <p className="text-sm text-muted-foreground">Nama domain mudah diingat dan representatif.</p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <Users className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Email Bisnis</h3>
                    <p className="text-sm text-muted-foreground">Alamat email sesuai domain untuk profesionalisme.</p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <Star className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Setup & Dukungan</h3>
                    <p className="text-sm text-muted-foreground">Panduan konfigurasi DNS, SSL, dan hosting.</p>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-primary/10 rounded-lg p-6 mt-8 text-center">
                <h3 className="text-xl font-bold text-primary mb-3">Konsultasi & Pembelian Domain</h3>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="https://wa.me/628811337893?text=Halo, saya ingin konsultasi domain profesional untuk bisnis">
                    Konsultasi via WhatsApp
                  </Link>
                </Button>
              </div>
            </section>
          </TabsContent>

          {/* Tab 4: Crypto Asset */}
          <TabsContent value="crypto">
            <section className="py-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Crypto Asset</h2>
                <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
                  Edukasi dasar tentang blockchain, wallet, dan keamanan aset kripto. Pelajari cara menyimpan dengan
                  aman dan memahami risiko sebelum bertransaksi.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <ShieldCheck className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Keamanan Wallet</h3>
                    <p className="text-sm text-muted-foreground">Seed phrase, hardware wallet, dan praktik aman.</p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <Zap className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">On-chain Basics</h3>
                    <p className="text-sm text-muted-foreground">Transaksi, fee, dan jaringan populer.</p>
                  </CardContent>
                </Card>
                <Card className="p-6">
                  <CardContent className="pt-6">
                    <Headphones className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-semibold mb-1">Pendampingan</h3>
                    <p className="text-sm text-muted-foreground">Sesi edukasi 1-on-1 sesuai kebutuhan Anda.</p>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-primary/10 rounded-lg p-6 mt-8 text-center">
                <h3 className="text-xl font-bold text-primary mb-3">Tanya Seputar Crypto</h3>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="https://wa.me/628811337893?text=Halo, saya ingin tanya seputar crypto asset">
                    Hubungi via WhatsApp
                  </Link>
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Disclaimer: Bukan nasihat keuangan. Selalu riset sendiri dan pahami risiko.
                </p>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
