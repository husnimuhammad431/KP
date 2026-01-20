import { motion } from "framer-motion";
import {
  Shield,
  CheckCircle2,
  Building2,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";

export default function NIBVerification() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-blue-600 mb-3">
              Verifikasi Legal
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Bisnis Terdaftar & Terverifikasi Resmi
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Panata Numasagi adalah perusahaan yang terdaftar secara legal di
              Indonesia, terverifikasi melalui sistem Online Single Submission
              (OSS) dengan NIB (Nomor Induk Berusaha) yang valid.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <Building2 className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Ukuran Perusahaan
                  </p>
                  <p className="text-slate-600 text-sm">Kurang dari 100 m²</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Didirikan</p>
                  <p className="text-slate-600 text-sm">2020</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Lokasi</p>
                  <p className="text-slate-600 text-sm">Garut, Jawa Barat</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Karyawan</p>
                  <p className="text-slate-600 text-sm">5-10 Orang</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - NIB Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">
                      Sertifikat NIB
                    </p>
                    <p className="text-slate-400 text-sm">Pendaftaran Usaha</p>
                  </div>
                </div>
                <div className="bg-green-500/20 text-green-400 text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Terverifikasi
                </div>
              </div>

              {/* NIB Details */}
              <div className="space-y-6">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Nomor NIB</p>
                  <p className="text-white text-2xl font-mono font-bold tracking-wider">
                    0276000971156
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-slate-400 text-xs mb-1">
                      Nama Perusahaan
                    </p>
                    <p className="text-white font-semibold">Panata Numasagi</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-slate-400 text-xs mb-1">Status Pajak</p>
                    <p className="text-white font-semibold">PKP (Kena Pajak)</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-slate-400 text-xs mb-1">
                      Terakhir Diperbarui
                    </p>
                    <p className="text-white font-semibold">3 Agustus 2023</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-slate-400 text-xs mb-1">
                      Tanggal Verifikasi
                    </p>
                    <p className="text-white font-semibold">23 Juni 2025</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-slate-400 text-xs text-center">
                    Terverifikasi melalui Sistem Online Single Submission (OSS)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
