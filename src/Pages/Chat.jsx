import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

// Knowledge base lengkap tentang semua informasi website
const servicesKnowledge = {
  "perangkat keras": {
    keywords: ["hardware", "perangkat keras", "server", "komputer", "laptop", "pc", "desktop", "workstation", "jaringan", "network"],
    response: "Kami menyediakan solusi perangkat keras IT lengkap:\n\n• Server & Workstation berkualitas tinggi\n• Peralatan Jaringan profesional\n• Solusi Penyimpanan (Storage)\n• Peripheral & Aksesoris\n• Pengadaan Perangkat Keras\n• Instalasi & Konfigurasi lengkap\n\nSemua produk kami dilengkapi dengan garansi dan dukungan teknis. Apakah Anda tertarik dengan layanan tertentu?",
    suggestions: ["Berapa harga server?", "Apakah ada garansi?", "Layanan instalasi tersedia?"]
  },
  "software": {
    keywords: ["software", "perangkat lunak", "aplikasi", "sistem", "program", "development", "web app", "mobile app"],
    response: "Kami ahli dalam pengembangan perangkat lunak custom:\n\n• Aplikasi Web Modern & Responsif\n• Aplikasi Mobile (iOS & Android)\n• Perangkat Lunak Enterprise\n• Pengembangan API & Microservices\n• Desain & Optimasi Database\n• Migrasi Sistem Legacy\n\nSetiap solusi disesuaikan dengan kebutuhan bisnis Anda. Bisnis Anda membutuhkan aplikasi seperti apa?",
    suggestions: ["Berapa lama development?", "Apakah ada maintenance?", "Bisa custom fitur?"]
  },
  "ecommerce": {
    keywords: ["ecommerce", "e-commerce", "toko online", "shopware", "jualan online", "online shop", "marketplace"],
    response: "Solusi E-commerce kami sangat powerful:\n\n• Pengembangan Shopware Professional\n• Platform E-commerce Custom\n• Integrasi Payment Gateway\n• Manajemen Inventori Otomatis\n• Penjualan Multi-channel\n• Optimasi Performa & SEO\n\nShopware House adalah divisi khusus kami untuk e-commerce. Ingin memulai toko online atau upgrade yang sudah ada?",
    suggestions: ["Integrasi payment gateway?", "Support multi-currency?", "Ada training?"]
  },
  "integrasi": {
    keywords: ["integrasi", "integration", "erp", "crm", "api", "sistem", "koneksi"],
    response: "Kami menghubungkan sistem Anda dengan seamless:\n\n• Integrasi ERP (Enterprise Resource Planning)\n• Solusi CRM (Customer Relationship Management)\n• API Pihak Ketiga\n• Migrasi Data Aman\n• Otomasi Alur Kerja\n• Sinkronisasi Real-time\n\nSemua integrasi dilakukan dengan standar keamanan tertinggi. Sistem apa yang ingin Anda integrasikan?",
    suggestions: ["Sistem apa yang didukung?", "Berapa lama integrasi?", "Ada dokumentasi?"]
  },
  "maintenance": {
    keywords: ["maintenance", "pemeliharaan", "support", "dukungan", "bantuan", "help", "24/7"],
    response: "Layanan pemeliharaan & dukungan kami:\n\n• Dukungan Teknis 24/7\n• Pemeliharaan Preventif\n• Monitoring Sistem Real-time\n• Update Keamanan Berkala\n• Tuning Performa\n• Pemulihan Bencana (Disaster Recovery)\n\nKami memastikan sistem Anda selalu berjalan optimal. Butuh bantuan teknis segera?",
    suggestions: ["Berapa biaya support?", "Response time berapa lama?", "Paket maintenance apa saja?"]
  },
  "tentang": {
    keywords: ["tentang", "about", "profil", "perusahaan", "company", "sejarah", "history", "panata numasagi"],
    response: "Tentang Panata Numasagi:\n\nDidirikan: 2020 di Garut, Jawa Barat\nTim: 5-10 profesional berpengalaman\nPengalaman: 5+ tahun di industri IT\nStatus: NIB Terverifikasi (0276000971156)\nSertifikasi: PKP (Pengusaha Kena Pajak)\n\nShopware House adalah divisi e-commerce kami. Kami berkomitmen memberikan solusi IT terbaik untuk bisnis Indonesia!",
    suggestions: ["Apa visi misi perusahaan?", "Nilai-nilai perusahaan?", "Milestone perusahaan?"]
  },
  "visi misi": {
    keywords: ["visi", "misi", "vision", "mission", "tujuan", "goal"],
    response: "Visi & Misi Kami:\n\nVISI:\nMenjadi mitra solusi IT paling terpercaya di Indonesia, memberdayakan bisnis melalui teknologi inovatif.\n\nMISI:\n• Menghadirkan solusi IT yang andal dan skalabel\n• Menjaga standar tertinggi kualitas layanan\n• Mendorong inovasi berkelanjutan\n• Membangun kemitraan jangka panjang\n\nKami fokus pada kesuksesan klien kami!",
    suggestions: ["Nilai-nilai perusahaan?", "Apa yang membedakan kalian?", "Lihat layanan lengkap"]
  },
  "nilai": {
    keywords: ["nilai", "values", "prinsip", "principle", "budaya", "culture"],
    response: "Nilai-Nilai Inti Kami:\n\n• Integritas - Kejujuran dan transparansi tertinggi\n• Keunggulan - Melampaui ekspektasi di setiap proyek\n• Kolaborasi - Kesuksesan klien adalah kesuksesan kami\n• Inovasi - Merangkul teknologi baru untuk solusi terbaik\n\nNilai-nilai ini memandu setiap keputusan kami!",
    suggestions: ["Bagaimana cara kerja kalian?", "Proses pengerjaan proyek?", "Hubungi tim sales"]
  },
  "kategori": {
    keywords: ["kategori", "category", "industri", "industry", "sektor", "sector"],
    response: "Industri yang Kami Layani:\n\n1. Elektronik, Komputer & Komunikasi\n2. Jasa Profesional\n3. Peralatan & Mesin Industri\n4. Peralatan Listrik & Telekomunikasi\n5. Peralatan Rumah Tangga & Kantor\n\nKami melayani 6 sektor industri dengan 50+ proyek terselesaikan dan 100% kepuasan klien!",
    suggestions: ["Solusi untuk industri saya?", "Pengalaman di sektor tertentu?", "Lihat portfolio"]
  },
  "harga": {
    keywords: ["harga", "biaya", "cost", "price", "budget", "tarif", "rate"],
    response: "Tentang Harga & Investasi:\n\nUntuk memberikan penawaran yang akurat, kami perlu memahami:\n• Scope proyek Anda\n• Kebutuhan spesifik\n• Timeline yang diinginkan\n• Budget range Anda\n\nSetiap proyek unik dan kami menawarkan solusi yang cost-effective. Mau konsultasi gratis dengan tim sales kami?",
    suggestions: ["Konsultasi gratis?", "Ada paket untuk startup?", "Metode pembayaran?"]
  },
  "kontak": {
    keywords: ["kontak", "contact", "hubungi", "telepon", "email", "whatsapp", "alamat", "lokasi"],
    response: "Hubungi Kami:\n\nWhatsApp: +62 813-2404-3815\nEmail: info@panatanumasagi.com\nLokasi: Garut, Jawa Barat, Indonesia\nJam Kerja: Senin-Jumat, 09:00-17:00 WIB\n\nAtau klik halaman 'Kontak' untuk mengisi form dan kami akan segera menghubungi Anda!",
    suggestions: ["Konsultasi gratis?", "Jadwalkan meeting?", "Lihat lokasi di maps"]
  },
  "proses": {
    keywords: ["proses", "process", "cara kerja", "workflow", "metodologi", "tahapan"],
    response: "Proses Kerja Kami:\n\n1. Penemuan (Discovery)\nAnalisis kebutuhan dan definisi tujuan yang jelas\n\n2. Perencanaan (Planning)\nRoadmap detail dengan timeline dan milestone\n\n3. Eksekusi (Execution)\nPengembangan agile dengan update rutin\n\n4. Pengiriman (Delivery)\nPengujian, deployment, dan dukungan berkelanjutan\n\nMetodologi terbukti untuk kesuksesan proyek!",
    suggestions: ["Berapa lama proyek selesai?", "Apakah ada garansi?", "Mulai konsultasi"]
  },
  "konsultasi": {
    keywords: ["konsultasi", "consultation", "gratis", "free", "meeting", "diskusi"],
    response: "Konsultasi GRATIS untuk Anda!\n\nDapatkan:\n• Analisis kebutuhan bisnis\n• Rekomendasi solusi terbaik\n• Estimasi timeline & budget\n• Tanpa komitmen\n\nKami siap membantu Anda menemukan solusi IT yang tepat. Mau jadwalkan konsultasi sekarang?",
    suggestions: ["Hubungi via WhatsApp", "Isi form kontak", "Tanya layanan spesifik"]
  },
  "portfolio": {
    keywords: ["portfolio", "portofolio", "project", "proyek", "case study", "klien", "client"],
    response: "Portfolio & Pencapaian:\n\n• 50+ Proyek Terselesaikan\n• 100% Kepuasan Klien\n• 5+ Tahun Pengalaman\n• 6 Sektor Industri\n\nKami telah membantu berbagai bisnis dari startup hingga enterprise mencapai transformasi digital mereka. Ingin lihat contoh proyek kami?",
    suggestions: ["Klien dari industri apa?", "Testimoni klien?", "Mulai proyek saya"]
  },
  "nib": {
    keywords: ["nib", "verifikasi", "verification", "legal", "legalitas", "sertifikat", "pkp"],
    response: "Legalitas & Sertifikasi:\n\nNIB Terverifikasi: 0276000971156\nStatus: Bersertifikat PKP\nTerdaftar: Garut, Jawa Barat\nVerifikasi Ulang: 2025\n\nKami adalah perusahaan resmi dan terpercaya yang menjaga standar tertinggi kepatuhan bisnis dan etika profesional!",
    suggestions: ["Mengapa pilih kami?", "Lihat layanan", "Hubungi kami"]
  }
};

// Suggested questions untuk guide user
const suggestedQuestions = [
  "Apa saja layanan yang tersedia?",
  "Berapa lama waktu pengerjaan proyek?",
  "Apakah ada paket untuk startup?",
  "Bagaimana cara konsultasi gratis?",
  "Apa yang membedakan kalian?",
  "Industri apa saja yang dilayani?",
];

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Selamat Datang di Panata Numasagi Assistant! 👋\n\nSaya AI Assistant yang siap membantu Anda dengan:\n📋 Informasi Layanan - Web, Mobile, AI & Enterprise Solutions\n📁 Portfolio - Project yang telah kami lanjutkan\n💬 Konsultasi - Diskusi kebutuhan project Anda\n💰 Estimasi - Timeline dan scope project\n\nSilakan tanyakan apa saja, saya siap membantu!",
      suggestions: suggestedQuestions.slice(0, 3)
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Generate contextual suggestions based on topic
  const getContextualSuggestions = (category) => {
    const contextualSugs = {
      "perangkat keras": ["Berapa harga server?", "Apakah ada garansi?", "Layanan instalasi tersedia?"],
      "software": ["Berapa lama development?", "Apakah ada maintenance?", "Bisa custom fitur?"],
      "ecommerce": ["Integrasi payment gateway?", "Support multi-currency?", "Ada training?"],
      "integrasi": ["Sistem apa yang didukung?", "Berapa lama integrasi?", "Ada dokumentasi?"],
      "maintenance": ["Berapa biaya support?", "Response time berapa lama?", "Paket maintenance apa saja?"],
      "tentang": ["Apa visi misi perusahaan?", "Nilai-nilai perusahaan?", "Milestone perusahaan?"],
      "visi misi": ["Nilai-nilai perusahaan?", "Apa yang membedakan kalian?", "Lihat layanan lengkap"],
      "nilai": ["Bagaimana cara kerja kalian?", "Proses pengerjaan proyek?", "Hubungi tim sales"],
      "kategori": ["Solusi untuk industri saya?", "Pengalaman di sektor tertentu?", "Lihat portfolio"],
      "harga": ["Konsultasi gratis?", "Ada paket untuk startup?", "Metode pembayaran?"],
      "kontak": ["Konsultasi gratis?", "Jadwalkan meeting?", "Lihat lokasi di maps"],
      "proses": ["Berapa lama proyek selesai?", "Apakah ada garansi?", "Mulai konsultasi"],
      "konsultasi": ["Hubungi via WhatsApp", "Isi form kontak", "Tanya layanan spesifik"],
      "portfolio": ["Klien dari industri apa?", "Testimoni klien?", "Mulai proyek saya"],
      "nib": ["Mengapa pilih kami?", "Lihat layanan", "Hubungi kami"],
    };
    return contextualSugs[category] || suggestedQuestions.slice(0, 3);
  };

  const findResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();

    // Check for greetings
    const greetings = ["halo", "hai", "hi", "hello", "hey", "selamat pagi", "selamat siang", "selamat sore", "selamat malam", "pagi", "siang", "sore", "malam", "assalamualaikum"];
    if (greetings.some(greeting => lowerInput.includes(greeting))) {
      const hour = new Date().getHours();
      let timeGreeting = "Selamat datang";
      
      if (hour >= 5 && hour < 11) {
        timeGreeting = "Selamat pagi";
      } else if (hour >= 11 && hour < 15) {
        timeGreeting = "Selamat siang";
      } else if (hour >= 15 && hour < 18) {
        timeGreeting = "Selamat sore";
      } else {
        timeGreeting = "Selamat malam";
      }
      
      return {
        response: `${timeGreeting}! 👋\n\nSenang bertemu dengan Anda! Saya AI Assistant dari Panata Numasagi yang siap membantu dengan:\n\n📋 Informasi Layanan - Web, Mobile, AI & Enterprise Solutions\n📁 Portfolio - Project yang telah kami lanjutkan\n💬 Konsultasi - Diskusi kebutuhan project Anda\n💰 Estimasi - Timeline dan scope project\n\nSilakan tanyakan apa saja, saya siap membantu!`,
        suggestions: suggestedQuestions.slice(0, 3),
      };
    }

    // Check each category
    for (const [category, data] of Object.entries(servicesKnowledge)) {
      if (data.keywords.some((keyword) => lowerInput.includes(keyword))) {
        return {
          response: data.response,
          suggestions: getContextualSuggestions(category),
        };
      }
    }

    // Default response
    return {
      response: "Terima kasih atas pertanyaannya! Saya khusus membantu informasi tentang:\n\n• Solusi Perangkat Keras IT\n• Pengembangan Software\n• E-commerce & Shopware\n• Integrasi Sistem\n• Maintenance & Support\n\nBisa Anda ceritakan lebih detail kebutuhan IT bisnis Anda?",
      suggestions: suggestedQuestions.slice(0, 3),
    };
  };

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const { response, suggestions } = findResponse(text);
      const botMessage = {
        role: "assistant",
        content: response,
        suggestions: suggestions,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSend(suggestion);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl("Home")}>
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900">Panata Numasagi Assistant</h1>
                <p className="text-xs text-slate-500">AI Powered</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="ml-auto gap-2">
              <Sparkles className="w-4 h-4" />
              Chat Baru
            </Button>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto mt-[73px] mb-[120px]">
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <div className="space-y-6">
            <AnimatePresence>
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}
                  <div className="flex flex-col gap-2 max-w-[80%]">
                    <div
                      className={`p-4 rounded-2xl whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white rounded-tr-none"
                          : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none"
                      }`}
                    >
                      {msg.content}
                    </div>
                    {/* Suggested Questions */}
                    {msg.role === "assistant" && msg.suggestions && (
                      <div className="flex flex-wrap gap-2 mt-1">
                        {msg.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs px-3 py-1.5 bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 rounded-full transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-slate-600" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t shadow-lg fixed bottom-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-4 max-w-4xl">
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ketik pertanyaan Anda..."
              className="flex-1 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500"
            />
            <Button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl px-6"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-slate-500 mt-2 text-center">
            AI Assistant siap membantu kebutuhan IT bisnis Anda. Verifikasi informasi penting.
          </p>
        </div>
      </div>
    </div>
  );
}
