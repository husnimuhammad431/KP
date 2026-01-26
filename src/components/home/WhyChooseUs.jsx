import { motion } from "framer-motion";
import {
  Shield,
  Users,
  Lock,
  HeartHandshake,
  Award,
  Clock,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Shield,
    title: "Terverifikasi & Terdaftar",
    description:
      "Terverifikasi resmi dengan NIB dan terdaftar sebagai Pengusaha Kena Pajak (PKP) di Indonesia.",
  },
  {
    icon: Users,
    title: "Tim Ahli",
    description:
      "Profesional berdedikasi dengan keahlian mendalam dalam perangkat keras, perangkat lunak, dan integrasi sistem.",
  },
  {
    icon: Lock,
    title: "Solusi Aman",
    description:
      "Standar keamanan tingkat enterprise untuk melindungi data dan infrastruktur bisnis Anda.",
  },
  {
    icon: HeartHandshake,
    title: "Berfokus pada Klien",
    description:
      "Kami mengutamakan kebutuhan bisnis Anda dan memberikan solusi yang melampaui ekspektasi.",
  },
  {
    icon: Award,
    title: "Jaminan Kualitas",
    description:
      "Proses pengujian dan kontrol kualitas yang ketat memastikan solusi yang andal dan tahan lama.",
  },
  {
    icon: Clock,
    title: "Pengiriman Tepat Waktu",
    description:
      "Kami menghormati tenggat waktu dan menyelesaikan proyek tepat waktu tanpa mengorbankan kualitas.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          light
          subtitle="Mengapa Memilih Kami"
          title="Mitra Teknologi Terpercaya Anda"
          description="Kami menggabungkan keahlian, keandalan, dan inovasi untuk menghadirkan solusi IT yang mendorong bisnis Anda maju."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 h-full border border-white/10 hover:border-transparent transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-indigo-500/20">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
