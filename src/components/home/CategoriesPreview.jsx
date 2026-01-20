import { motion } from "framer-motion";
import {
  Cpu,
  Briefcase,
  Heart,
  Factory,
  Zap,
  Home,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const categories = [
  {
    icon: Cpu,
    title: "Elektronik, Komputer & Komunikasi",
    description: "Solusi perangkat keras IT dan komunikasi yang komprehensif",
  },
  {
    icon: Briefcase,
    title: "Jasa Profesional",
    description: "Konsultasi ahli dan layanan teknologi bisnis",
  },
  {
    icon: Heart,
    title: "Kesehatan & Kecantikan",
    description: "Solusi teknologi untuk industri kesehatan dan wellness",
  },
  {
    icon: Factory,
    title: "Peralatan & Mesin Industri",
    description: "Solusi otomasi industri dan mesin",
  },
  {
    icon: Zap,
    title: "Peralatan Listrik & Telekomunikasi",
    description: "Sistem tenaga dan infrastruktur telekomunikasi",
  },
  {
    icon: Home,
    title: "Peralatan Rumah Tangga & Kantor",
    description: "Solusi pintar untuk rumah dan kantor",
  },
];

export default function CategoriesPreview() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionHeading
          subtitle="Kategori Bisnis"
          title="Industri yang Kami Layani"
          description="Kami menyediakan solusi teknologi di berbagai sektor industri, membantu bisnis dari berbagai jenis mengadopsi transformasi digital."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl p-6 h-full border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-indigo-500 transition-all duration-300">
                  <category.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-slate-500 text-sm">
                    {category.description}
                  </p>
                </div>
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
          <Link to={createPageUrl("Categories")}>
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8"
            >
              Jelajahi Semua Kategori
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
