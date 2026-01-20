import { motion } from "framer-motion";
import {
  Monitor,
  Code,
  ShoppingCart,
  Settings,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const services = [
  {
    icon: Monitor,
    title: "Solusi Perangkat Keras IT",
    description:
      "Infrastruktur perangkat keras lengkap termasuk server, workstation, peralatan jaringan, dan peripheral untuk kebutuhan bisnis Anda.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Code,
    title: "Pengembangan Perangkat Lunak",
    description:
      "Solusi perangkat lunak khusus yang disesuaikan dengan proses bisnis Anda, dari aplikasi web hingga sistem enterprise.",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: ShoppingCart,
    title: "Pengembangan E-commerce",
    description:
      "Platform Shopware dan e-commerce khusus yang mendorong penjualan dan memberikan pengalaman belanja yang mulus.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Settings,
    title: "Integrasi Sistem",
    description:
      "Menghubungkan sistem dan aplikasi Anda yang ada secara mulus untuk meningkatkan alur kerja dan manajemen data.",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Wrench,
    title: "Pemeliharaan & Dukungan",
    description:
      "Layanan dukungan teknis dan pemeliharaan 24/7 untuk menjaga infrastruktur IT Anda berjalan lancar.",
    color: "from-teal-500 to-teal-600",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionHeading
          subtitle="Apa yang Kami Tawarkan"
          title="Solusi IT Komprehensif"
          description="Dari perangkat keras hingga perangkat lunak, kami menyediakan solusi teknologi end-to-end yang memberdayakan bisnis Anda untuk berkembang di era digital."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 h-full shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-blue-100">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to={createPageUrl("Services")}>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-300 hover:border-blue-500 hover:text-blue-600 rounded-xl px-8"
            >
              Lihat Semua Layanan
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
