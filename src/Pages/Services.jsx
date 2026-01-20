import { motion } from "framer-motion";
import {
  Monitor,
  Code,
  ShoppingCart,
  Settings,
  Wrench,
  Server,
  Database,
  Cloud,
  Smartphone,
  Globe,
  Shield,
  Headphones,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

const mainServices = [
  {
    icon: Monitor,
    title: "Solusi Perangkat Keras IT",
    description:
      "Infrastruktur perangkat keras lengkap untuk mendukung operasi bisnis Anda.",
    color: "from-blue-500 to-blue-600",
    features: [
      "Server & Workstation",
      "Peralatan Jaringan",
      "Solusi Penyimpanan",
      "Peripheral & Aksesoris",
      "Pengadaan Perangkat Keras",
      "Instalasi & Konfigurasi",
    ],
  },
  {
    icon: Code,
    title: "Pengembangan Perangkat Lunak",
    description:
      "Solusi perangkat lunak khusus yang disesuaikan dengan kebutuhan bisnis unik Anda.",
    color: "from-indigo-500 to-indigo-600",
    features: [
      "Aplikasi Web",
      "Aplikasi Mobile",
      "Perangkat Lunak Enterprise",
      "Pengembangan API",
      "Desain Database",
      "Migrasi Sistem Legacy",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Shopware & E-commerce",
    description:
      "Platform e-commerce yang kuat untuk mendorong penjualan dan pertumbuhan.",
    color: "from-purple-500 to-purple-600",
    features: [
      "Pengembangan Shopware",
      "Platform E-commerce Khusus",
      "Integrasi Pembayaran",
      "Manajemen Inventori",
      "Penjualan Multi-channel",
      "Optimasi Performa",
    ],
  },
  {
    icon: Settings,
    title: "Integrasi Sistem",
    description:
      "Menghubungkan sistem Anda dengan mulus untuk efisiensi yang lebih baik.",
    color: "from-cyan-500 to-cyan-600",
    features: [
      "Integrasi ERP",
      "Solusi CRM",
      "API Pihak Ketiga",
      "Migrasi Data",
      "Otomasi Alur Kerja",
      "Sinkronisasi Real-time",
    ],
  },
  {
    icon: Wrench,
    title: "Pemeliharaan & Dukungan",
    description: "Jaga infrastruktur IT Anda berjalan pada performa puncak.",
    color: "from-teal-500 to-teal-600",
    features: [
      "Dukungan Teknis 24/7",
      "Pemeliharaan Preventif",
      "Monitoring Sistem",
      "Update Keamanan",
      "Tuning Performa",
      "Pemulihan Bencana",
    ],
  },
];

const additionalServices = [
  {
    icon: Cloud,
    title: "Solusi Cloud",
    description: "Infrastruktur cloud yang skalabel dan layanan migrasi",
  },
  {
    icon: Shield,
    title: "Keamanan Siber",
    description: "Solusi keamanan komprehensif untuk melindungi data Anda",
  },
  {
    icon: Database,
    title: "Manajemen Data",
    description: "Desain, optimasi, dan manajemen database",
  },
  {
    icon: Smartphone,
    title: "Solusi Mobile",
    description: "Aplikasi mobile native dan cross-platform",
  },
  {
    icon: Globe,
    title: "Pengembangan Web",
    description: "Website dan aplikasi web modern yang responsif",
  },
  {
    icon: Headphones,
    title: "Konsultasi IT",
    description: "Konsultasi dan perencanaan teknologi strategis",
  },
];

export default function Services() {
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
              Layanan Kami
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Solusi{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                IT End-to-End
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Dari infrastruktur perangkat keras hingga pengembangan perangkat
              lunak khusus, kami menyediakan solusi teknologi komprehensif yang
              memberdayakan bisnis Anda.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Layanan Utama"
            title="Apa yang Terbaik Kami Lakukan"
            description="Penawaran layanan utama kami dirancang untuk mengatasi kebutuhan teknologi bisnis Anda yang paling kritis."
          />

          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-slate-600 mb-6">
                    {service.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  className={`${
                    index % 2 === 1 ? "lg:order-1" : ""
                  } bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-10 aspect-square flex items-center justify-center`}
                >
                  <div
                    className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-xl`}
                  >
                    <service.icon className="w-16 h-16 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Layanan Lainnya"
            title="Penawaran Tambahan"
            description="Layanan khusus untuk melengkapi kebutuhan teknologi inti Anda."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-lg hover:border-blue-100 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center mb-5">
                  <service.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Proses Kami"
            title="Cara Kami Bekerja"
            description="Metodologi yang terbukti memastikan keberhasilan pengiriman proyek setiap kali."
          />

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Penemuan",
                description:
                  "Kami menganalisis kebutuhan Anda dan mendefinisikan tujuan yang jelas",
              },
              {
                step: "02",
                title: "Perencanaan",
                description: "Roadmap detail dengan timeline dan milestone",
              },
              {
                step: "03",
                title: "Eksekusi",
                description: "Pengembangan agile dengan update rutin",
              },
              {
                step: "04",
                title: "Pengiriman",
                description:
                  "Pengujian, deployment, dan dukungan berkelanjutan",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-blue-100 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.description}</p>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-3 w-6 h-6 text-blue-300" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
