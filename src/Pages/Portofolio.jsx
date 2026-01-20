import { motion } from "framer-motion";
import {
  ExternalLink,
  ShoppingCart,
  Monitor,
  Database,
  Globe,
  Smartphone,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

const projects = [
  {
    title: "Platform E-Commerce",
    category: "Pengembangan Shopware",
    description:
      "Solusi e-commerce lengkap dengan manajemen inventori terintegrasi, pemrosesan pembayaran, dan kemampuan penjualan multi-channel.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    tags: ["Shopware", "E-commerce", "Integrasi Pembayaran"],
    icon: ShoppingCart,
  },
  {
    title: "Enterprise Resource Planning",
    category: "Integrasi Sistem",
    description:
      "Sistem ERP khusus yang mengintegrasikan modul penjualan, inventori, HR, dan akuntansi untuk perusahaan manufaktur.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    tags: ["ERP", "Integrasi", "Manufaktur"],
    icon: Database,
  },
  {
    title: "Website Korporat",
    category: "Pengembangan Web",
    description:
      "Website korporat modern dan responsif dengan integrasi CMS dan optimasi SEO untuk perusahaan jasa keuangan.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    tags: ["Web Design", "CMS", "SEO"],
    icon: Globe,
  },
  {
    title: "Setup Infrastruktur IT",
    category: "Solusi Perangkat Keras",
    description:
      "Deployment infrastruktur IT lengkap termasuk server, jaringan, dan sistem keamanan untuk startup yang berkembang.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    tags: ["Perangkat Keras", "Jaringan", "Keamanan"],
    icon: Monitor,
  },
  {
    title: "Aplikasi Inventori Mobile",
    category: "Pengembangan Mobile",
    description:
      "Aplikasi mobile cross-platform untuk pelacakan inventori real-time dan manajemen gudang.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    tags: ["Mobile", "Inventori", "Real-time"],
    icon: Smartphone,
  },
  {
    title: "Otomasi Proses Bisnis",
    category: "Integrasi Sistem",
    description:
      "Sistem workflow otomatis yang menghubungkan berbagai departemen dan mengurangi proses manual hingga 70%.",
    image:
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=600&fit=crop",
    tags: ["Otomasi", "Workflow", "Integrasi"],
    icon: Settings,
  },
];

const testimonials = [
  {
    quote:
      "Panata Numasagi menghadirkan platform e-commerce yang luar biasa yang melampaui ekspektasi kami. Keahlian mereka dalam Shopware tidak tertandingi.",
    author: "Pemilik Bisnis",
    company: "Perusahaan Retail",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Sistem ERP yang mereka implementasikan mengubah operasi kami. Kami telah melihat peningkatan signifikan dalam efisiensi dan produktivitas.",
    author: "Manajer Operasional",
    company: "Perusahaan Manufaktur",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Profesional, andal, dan inovatif. Mereka memahami kebutuhan kami dan menghadirkan solusi yang sempurna untuk bisnis kami.",
    author: "Direktur IT",
    company: "Jasa Keuangan",
    avatar:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop",
  },
];

export default function Portfolio() {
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
              Karya Kami
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Portofolio &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Proyek
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Jelajahi proyek-proyek yang telah kami selesaikan yang menampilkan
              keahlian kami dalam menghadirkan solusi teknologi inovatif di
              berbagai industri.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Proyek Unggulan"
            title="Karya Terbaru Kami"
            description="Pilihan proyek yang mendemonstrasikan kemampuan dan komitmen kami terhadap keunggulan."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Badge className="bg-white/90 text-slate-700">
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                        <project.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-bold text-lg text-slate-900">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-slate-100 text-slate-600 text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Testimoni Klien"
            title="Apa Kata Klien Kami"
            description="Dengarkan dari bisnis yang telah mentransformasi operasi mereka dengan solusi kami."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-white rounded-2xl p-8 h-full shadow-sm">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-slate-600 mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        {testimonial.author}
                      </p>
                      <p className="text-slate-500 text-sm">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
    
  );
}




