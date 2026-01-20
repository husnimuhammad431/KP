import { motion } from "framer-motion";
import {
  Cpu,
  Briefcase,
  Heart,
  Factory,
  Zap,
  Home,
  Monitor,
  Code,
  Server,
  Smartphone,
  Shield,
  Headphones,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

const categories = [
  {
    icon: Cpu,
    title: "Elektronik, Komputer & Komunikasi",
    description:
      "Solusi perangkat keras IT komprehensif termasuk komputer, server, peralatan jaringan, dan perangkat komunikasi untuk bisnis dari semua ukuran.",
    color: "from-blue-500 to-blue-600",
    solutions: [
      "Komputer Desktop & Laptop",
      "Server & Data Center",
      "Peralatan Jaringan",
      "Sistem Komunikasi",
      "Peripheral & Aksesoris",
    ],
  },
  {
    icon: Briefcase,
    title: "Jasa Profesional",
    description:
      "Konsultasi ahli dan layanan teknologi untuk membantu bisnis mengoptimalkan operasi IT dan inisiatif transformasi digital mereka.",
    color: "from-indigo-500 to-indigo-600",
    solutions: [
      "Konsultasi IT",
      "Manajemen Proyek",
      "Integrasi Sistem",
      "Pelatihan & Dukungan",
      "Otomasi Proses",
    ],
  },
  {
    icon: Heart,
    title: "Kesehatan & Kecantikan",
    description:
      "Solusi teknologi yang disesuaikan untuk industri kesehatan dan wellness, dari sistem manajemen pasien hingga perangkat lunak salon kecantikan.",
    color: "from-pink-500 to-pink-600",
    solutions: [
      "Sistem Manajemen Kesehatan",
      "Perangkat Lunak Rekam Medis",
      "Penjadwalan Appointment",
      "Manajemen Inventori",
      "Solusi POS",
    ],
  },
  {
    icon: Factory,
    title: "Peralatan & Mesin Industri",
    description:
      "Solusi teknologi tingkat industri termasuk sistem otomasi, integrasi mesin, dan perangkat lunak manufaktur.",
    color: "from-orange-500 to-orange-600",
    solutions: [
      "Otomasi Industri",
      "Perangkat Lunak Manufaktur",
      "Monitoring Peralatan",
      "Sistem Supply Chain",
      "Solusi Kontrol Kualitas",
    ],
  },
  {
    icon: Zap,
    title: "Peralatan Listrik & Telekomunikasi",
    description:
      "Solusi infrastruktur listrik dan telekomunikasi lengkap untuk aplikasi komersial dan industri.",
    color: "from-yellow-500 to-amber-600",
    solutions: [
      "Sistem Telekomunikasi",
      "Solusi VoIP",
      "Manajemen Daya",
      "Infrastruktur Jaringan",
      "Kabel & Instalasi",
    ],
  },
  {
    icon: Home,
    title: "Peralatan Rumah Tangga & Kantor",
    description:
      "Solusi teknologi pintar untuk rumah dan kantor, termasuk otomasi, sistem keamanan, dan alat produktivitas.",
    color: "from-green-500 to-green-600",
    solutions: [
      "Sistem Smart Home",
      "Otomasi Kantor",
      "Keamanan & Kontrol Akses",
      "CCTV & Pengawasan",
      "Perangkat Lunak Produktivitas",
    ],
  },
];

export default function Categories() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-blue-400 mb-4">
              Kategori Bisnis
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Industri{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                yang Kami Layani
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Kami menyediakan solusi teknologi khusus di berbagai sektor
              industri, membantu bisnis mengadopsi transformasi digital dan
              mencapai tujuan mereka.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid lg:grid-cols-5 gap-8 items-start"
              >
                {/* Icon & Title */}
                <div className="lg:col-span-2">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-5`}
                  >
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {category.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Solutions */}
                <div className="lg:col-span-3">
                  <div className="bg-slate-50 rounded-2xl p-8">
                    <h4 className="font-semibold text-slate-900 mb-4">
                      Solusi yang Kami Sediakan
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {category.solutions.map((solution) => (
                        <div
                          key={solution}
                          className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm"
                        >
                          <div
                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}
                          />
                          <span className="text-slate-700">{solution}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Jangkauan Kami"
            title="Melayani Berbagai Industri"
            description="Keahlian kami mencakup berbagai sektor, memberikan solusi yang disesuaikan untuk setiap tantangan unik."
          />

          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: "6", label: "Sektor Industri" },
              { number: "50+", label: "Proyek Terselesaikan" },
              { number: "100%", label: "Kepuasan Klien" },
              { number: "24/7", label: "Dukungan Tersedia" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </p>
                <p className="text-slate-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
