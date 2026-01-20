import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Shield, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Beranda", page: "Home" },
  { name: "Tentang", page: "About" },
  { name: "Layanan", page: "Services" },
  { name: "Kategori", page: "Categories" },
  { name: "Portofolio", page: "Portfolio" },
  { name: "Kontak", page: "Contact" },
];

export default function Layout({ children, currentPageName }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to={createPageUrl("Home")}
              className="flex items-center gap-3"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  isScrolled ? "bg-blue-600" : "bg-white/20 backdrop-blur-sm"
                }`}
              >
                <Building2
                  className={`w-5 h-5 ${
                    isScrolled ? "text-white" : "text-white"
                  }`}
                />
              </div>
              <div>
                <span
                  className={`font-bold text-lg block leading-tight transition-colors ${
                    isScrolled ? "text-slate-900" : "text-white"
                  }`}
                >
                  Shopware House
                </span>
                <span
                  className={`text-xs transition-colors ${
                    isScrolled ? "text-slate-500" : "text-white/70"
                  }`}
                >
                  by Panata Numasagi
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={createPageUrl(item.page)}
                  className={`text-sm font-medium transition-colors relative group ${
                    currentPageName === item.page
                      ? isScrolled
                        ? "text-blue-600"
                        : "text-white"
                      : isScrolled
                      ? "text-slate-600 hover:text-blue-600"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300 ${
                      currentPageName === item.page ? "w-full" : ""
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to={createPageUrl("Contact")}>
                <Button
                  className={`rounded-xl px-6 ${
                    isScrolled
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "bg-white text-slate-900 hover:bg-white/90"
                  }`}
                >
                  Mulai Sekarang
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                isScrolled
                  ? "text-slate-900 hover:bg-slate-100"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t shadow-lg"
            >
              <nav className="container mx-auto px-6 py-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.page)}
                    className={`block py-3 text-base font-medium border-b border-slate-100 last:border-0 ${
                      currentPageName === item.page
                        ? "text-blue-600"
                        : "text-slate-700 hover:text-blue-600"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link to={createPageUrl("Contact")} className="block mt-4">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                    Mulai Sekarang
                  </Button>
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-bold text-lg block leading-tight">
                    Shopware House
                  </span>
                  <span className="text-xs text-slate-400">
                    by Panata Numasagi
                  </span>
                </div>
              </div>
              <p className="text-slate-400 mb-6 max-w-md">
                Mitra solusi IT terpercaya Anda di Indonesia. Kami menyediakan
                solusi perangkat keras dan perangkat lunak yang komprehensif
                untuk bisnis dari semua ukuran.
              </p>
              <div className="flex items-center gap-2 text-sm text-amber-400">
                <Shield className="w-4 h-4" />
                <span>NIB Terverifikasi: 0276000971156</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Tautan Cepat</h3>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={createPageUrl(item.page)}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-white mb-4">Layanan</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Solusi Perangkat Keras IT</li>
                <li>Pengembangan Perangkat Lunak</li>
                <li>Pengembangan E-commerce</li>
                <li>Integrasi Sistem</li>
                <li>Dukungan Teknis</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Panata Numasagi. Hak cipta
              dilindungi.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <span>Bersertifikat PKP</span>
              <span>•</span>
              <span>Garut, Jawa Barat, Indonesia</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
