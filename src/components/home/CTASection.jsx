import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function CTASection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-12 md:p-16 overflow-hidden"
        >
          {/* Background Patterns */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Siap Mentransformasi Bisnis Anda?
            </h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              Mari diskusikan bagaimana solusi IT kami dapat membantu Anda
              mencapai tujuan bisnis. Hubungi kami hari ini untuk konsultasi
              gratis.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Link to={createPageUrl("Contact")}>
                <Button
                  size="lg"
                  className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl shadow-xl group"
                >
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to={createPageUrl("Portfolio")}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl"
                >
                  Lihat Portofolio
                </Button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="tel:+62"
                className="flex items-center justify-center gap-2 text-blue-100 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>Hubungi Kami</span>
              </a>
              <a
                href="mailto:info@panatanumasagi.com"
                className="flex items-center justify-center gap-2 text-blue-100 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>info@panatanumasagi.com</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
