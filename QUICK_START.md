# 🚀 Quick Start Guide - Gemini AI Chatbot

Panduan cepat untuk mengaktifkan AI chatbot dengan Gemini.

## ⚡ 3 Langkah Mudah

### 1️⃣ Dapatkan API Key

1. Buka [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Login dengan akun Google
3. Klik **"Create API Key"**
4. Copy API key yang dihasilkan

### 2️⃣ Tambahkan ke .env

Buka file `.env` di root project dan edit:

```env
VITE_GEMINI_API_KEY=AIzaSy...paste_api_key_disini
```

**PENTING:** Ganti `your_gemini_api_key_here` dengan API key yang sudah di-copy!

### 3️⃣ Restart Server

```bash
# Stop server (Ctrl+C)
# Lalu jalankan lagi:
npm run dev
```

## ✅ Cara Cek Apakah Sudah Berhasil

1. Buka aplikasi di browser (`http://localhost:5173`)
2. Klik tombol chatbot di kanan bawah
3. Lihat header chatbot - jika ada badge **"Gemini"** dengan icon ✨, berarti sudah aktif!
4. Coba tanya: "Apa saja layanan yang tersedia?"

### Jika Berhasil:
- ✅ Ada badge "Gemini" di header chatbot
- ✅ Respons lebih natural dan detail
- ✅ Bisa menjawab pertanyaan kompleks

### Jika Belum Berhasil:
- ❌ Tidak ada badge "Gemini"
- ❌ Ada pesan "Tip: Konfigurasikan Gemini API..."
- ❌ Respons masih sederhana

**Troubleshooting:**
1. Pastikan file `.env` ada di root project
2. Pastikan API key benar (tidak ada spasi)
3. Pastikan sudah restart server
4. Check console browser untuk error

## 🎯 Contoh Penggunaan

Setelah aktif, coba tanya:

- "Halo, siapa kamu?"
- "Jelaskan tentang layanan e-commerce development"
- "Bagaimana cara menghubungi tim sales?"
- "Apa keunggulan Panata Numasagi?"

## 📊 Mode Fallback

Jika API key tidak dikonfigurasi, chatbot tetap bisa digunakan dengan mode fallback (respons lokal berbasis keyword). Tapi untuk pengalaman terbaik, gunakan Gemini AI!

## 🔐 Keamanan

- ✅ File `.env` sudah ditambahkan ke `.gitignore`
- ✅ API key tidak akan ter-commit ke Git
- ✅ Aman untuk development

**JANGAN:**
- ❌ Commit file `.env` ke Git
- ❌ Share API key di public
- ❌ Hardcode API key di source code

## 🆘 Butuh Bantuan?

- 📚 Baca dokumentasi lengkap: [GEMINI_INTEGRATION.md](./GEMINI_INTEGRATION.md)
- 📱 WhatsApp: +62 813-2404-3815
- 📧 Email: info@panatanumasagi.com

---

**Selamat mencoba! 🎉**
