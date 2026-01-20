import { motion } from "framer-motion";
import {
  Shield,
  Target,
  Eye,
  Heart,
  CheckCircle2,
  Building2,
  Users,
  Calendar,
  MapPin,
  Award,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

const values = [
  {
    icon: Shield,
    title: "Integritas",
    description:
      "Kami menjunjung tinggi standar kejujuran dan transparansi tertinggi dalam semua urusan bisnis kami.",
  },
  {
    icon: Award,
    title: "Keunggulan",
    description:
      "Kami berusaha untuk keunggulan dalam setiap proyek, memberikan solusi yang melampaui ekspektasi.",
  },
  {
    icon: Users,
    title: "Kolaborasi",
    description:
      "Kami bekerja sama dengan klien kami, memperlakukan kesuksesan mereka sebagai kesuksesan kami.",
  },
  {
    icon: Heart,
    title: "Inovasi",
    description:
      "Kami merangkul teknologi baru dan pendekatan inovatif untuk memecahkan tantangan kompleks.",
  },
];

const milestones = [
  {
    year: "2020",
    event: "Perusahaan Didirikan",
    description: "Panata Numasagi didirikan di Garut, Jawa Barat",
  },
  {
    year: "2021",
    event: "Pendaftaran NIB",
    description: "Resmi terdaftar sebagai usaha terverifikasi",
  },
  {
    year: "2022",
    event: "Sertifikasi PKP",
    description: "Tersertifikasi sebagai Pengusaha Kena Pajak",
  },
  {
    year: "2023",
    event: "Shopware House",
    description: "Meluncurkan divisi e-commerce Shopware House",
  },
  {
    year: "2024",
    event: "Ekspansi",
    description: "Memperluas layanan ke klien enterprise",
  },
  {
    year: "2025",
    event: "Verifikasi NIB",
    description: "Verifikasi ulang pendaftaran usaha",
  },
];

export default function About() {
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
              Tentang Kami
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Membangun Masa Depan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Teknologi
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Panata Numasagi adalah penyedia solusi IT terkemuka di Indonesia,
              berkomitmen untuk menghadirkan solusi perangkat keras dan
              perangkat lunak yang inovatif untuk bisnis dari semua ukuran.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Kisah Kami
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  Didirikan pada tahun 2020,{" "}
                  <strong className="text-slate-900">Panata Numasagi</strong>{" "}
                  muncul dengan visi yang jelas: menjembatani kesenjangan antara
                  bisnis dan teknologi. Berbasis di Garut, Jawa Barat,
                  Indonesia, kami telah berkembang dari tim kecil menjadi
                  penyedia solusi IT terpercaya.
                </p>
                <p>
                  <strong className="text-slate-900">Shopware House</strong>{" "}
                  merupakan divisi khusus kami yang berfokus pada e-commerce dan
                  solusi perdagangan digital. Bersama-sama, kami menawarkan
                  layanan komprehensif yang mencakup seluruh spektrum kebutuhan
                  IT.
                </p>
                <p>
                  Sebagai perusahaan bersertifikat PKP dan terverifikasi NIB,
                  kami menjaga standar tertinggi kepatuhan bisnis dan etika
                  profesional, memastikan klien kami menerima layanan yang andal
                  dan terpercaya.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6">
                <Building2 className="w-8 h-8 text-blue-600 mb-3" />
                <p className="text-3xl font-bold text-slate-900">5+</p>
                <p className="text-slate-600">Tahun Pengalaman</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6">
                <Users className="w-8 h-8 text-green-600 mb-3" />
                <p className="text-3xl font-bold text-slate-900">5-10</p>
                <p className="text-slate-600">Anggota Tim</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6">
                <Calendar className="w-8 h-8 text-purple-600 mb-3" />
                <p className="text-3xl font-bold text-slate-900">2020</p>
                <p className="text-slate-600">Tahun Didirikan</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6">
                <MapPin className="w-8 h-8 text-amber-600 mb-3" />
                <p className="text-3xl font-bold text-slate-900">Garut</p>
                <p className="text-slate-600">Jawa Barat, Indonesia</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Visi Kami
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Menjadi mitra solusi IT paling terpercaya di Indonesia,
                memberdayakan bisnis melalui teknologi inovatif dan layanan luar
                biasa, mendorong transformasi digital di semua sektor industri.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Misi Kami
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">
                    Menghadirkan solusi IT yang andal dan skalabel sesuai
                    kebutuhan setiap klien
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">
                    Menjaga standar tertinggi kualitas layanan dan etika bisnis
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">
                    Mendorong inovasi dan perbaikan berkelanjutan dalam semua
                    operasi
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">
                    Membangun kemitraan jangka panjang berdasarkan kepercayaan
                    dan kesuksesan bersama
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Nilai Kami"
            title="Yang Mendorong Kami"
            description="Nilai-nilai inti kami memandu setiap keputusan yang kami buat dan setiap solusi yang kami berikan."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Perjalanan Kami"
            title="Tonggak Perusahaan"
            description="Momen-momen kunci dalam pertumbuhan dan perkembangan kami sebagai penyedia solusi IT terpercaya."
          />

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 transform md:-translate-x-1/2" />

              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-full md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    } pl-16 md:pl-0`}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                      <span className="inline-block text-sm font-bold text-blue-600 mb-2">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">
                        {milestone.event}
                      </h3>
                      <p className="text-slate-600 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full transform -translate-x-1/2 border-4 border-white shadow" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
