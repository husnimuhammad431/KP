import { motion } from "framer-motion";
import { MessageCircle, Zap, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ChatbotHighlight() {
  const features = [
    {
      icon: MessageCircle,
      title: "Respons Instan",
      description: "Dapatkan jawaban langsung untuk pertanyaan Anda",
    },
    {
      icon: Zap,
      title: "AI Cerdas",
      description: "Teknologi AI terbaru untuk membantu Anda 24/7",
    },
    {
      icon: Clock,
      title: "Tersedia 24/7",
      description: "Bantuan kapan saja Anda membutuhkannya",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 border border-blue-300 rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
          <span className="text-blue-700 text-sm font-semibold">FITUR BARU</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              AI Chatbot <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Pintar</span>
              <br />
              Siap Membantu Anda
            </h2>

            <p className="text-lg text-slate-600 mb-8">
              Dapatkan bantuan instan dari AI Chatbot kami yang dapat menjawab pertanyaan tentang layanan, produk, dan kebutuhan bisnis Anda kapan saja. Teknologi terdepan untuk pengalaman pelanggan yang lebih baik.
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{feature.title}</h3>
                      <p className="text-slate-600">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <Link to={createPageUrl("Chat")}>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl group">
                Coba AI Chatbot Sekarang
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Right Side - Visual */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            {/* Chat Bubble Container */}
            <div className="relative h-96 flex flex-col justify-center">
              {/* Floating Chat Bubbles */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="mb-4">
                <div className="bg-white rounded-2xl rounded-tl-none shadow-lg p-4 max-w-xs ml-auto mr-8">
                  <p className="text-slate-800 font-medium">Apa layanan yang tersedia?</p>
                </div>
              </motion.div>

              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className="mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl rounded-bl-none shadow-lg p-4 max-w-xs">
                  <p className="text-white">Kami menyediakan solusi IT komprehensif! 🚀</p>
                </div>
              </motion.div>

              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1 }}>
                <div className="bg-white rounded-2xl rounded-tl-none shadow-lg p-4 max-w-xs ml-auto mr-8">
                  <p className="text-slate-800 font-medium">Bagaimana cara memulai?</p>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-full opacity-20" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-100 rounded-full opacity-20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
