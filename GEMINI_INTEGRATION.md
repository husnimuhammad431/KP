# 🤖 Integrasi Gemini AI Chatbot

Chatbot di aplikasi Shopware House sekarang sudah terintegrasi dengan **Google Gemini AI** untuk memberikan pengalaman chat yang lebih natural dan intelligent!

## 🚀 Cara Setup

### 1. Dapatkan API Key Gemini

1. Kunjungi [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Login dengan akun Google Anda
3. Klik "Create API Key" atau "Get API Key"
4. Copy API key yang dihasilkan

### 2. Konfigurasi Environment Variable

1. Buat file `.env` di root project (sudah ada `.env.example` sebagai template)
2. Tambahkan API key Anda:

```env
VITE_GEMINI_API_KEY=AIzaSy...your_actual_api_key_here
```

3. **PENTING**: Jangan commit file `.env` ke Git! (sudah ditambahkan ke `.gitignore`)

### 3. Restart Development Server

```bash
npm run dev
```

## ✨ Fitur

### Mode Gemini AI (Jika API Key Dikonfigurasi)
- ✅ Respons natural dan kontekstual dari Gemini AI
- ✅ Memahami pertanyaan kompleks
- ✅ Menjawab dengan informasi lengkap tentang Panata Numasagi
- ✅ Badge "Gemini" di header chatbot
- ✅ Riwayat percakapan yang koheren

### Mode Fallback (Jika API Key Tidak Dikonfigurasi)
- ✅ Respons lokal berbasis keyword
- ✅ Tetap bisa menjawab pertanyaan dasar
- ✅ Notifikasi untuk mengaktifkan Gemini AI

## 🎯 System Instruction

Chatbot sudah dikonfigurasi dengan system instruction khusus untuk:
- Menjawab pertanyaan tentang layanan Panata Numasagi
- Memberikan informasi kontak yang akurat
- Mengarahkan pertanyaan harga ke tim sales
- Komunikasi ramah dan profesional dalam Bahasa Indonesia

## 📁 File yang Ditambahkan/Diubah

1. **`src/services/geminiService.js`** - Service untuk integrasi Gemini API
2. **`src/components/common/Chatbot.jsx`** - Updated dengan Gemini integration
3. **`.env.example`** - Template untuk environment variables
4. **`.gitignore`** - Updated untuk protect `.env` file

## 🔧 Troubleshooting

### Chatbot tidak menggunakan Gemini AI
- Pastikan file `.env` sudah dibuat di root project
- Pastikan API key sudah benar
- Restart development server setelah menambahkan `.env`

### Error "API_KEY_INVALID"
- Periksa kembali API key di Google AI Studio
- Pastikan API key tidak ada spasi atau karakter tambahan
- Pastikan API key Gemini sudah aktif

### Chatbot menampilkan respons fallback
- Ini normal jika API key belum dikonfigurasi
- Chatbot akan otomatis menggunakan respons lokal sebagai backup

## 🌐 Opsi Alternatif: Integrasi via N8N

Jika ingin menggunakan N8N untuk workflow yang lebih kompleks, berikut langkah-langkahnya:

### 1. Setup N8N Workflow
1. Install N8N (self-hosted atau cloud)
2. Buat workflow dengan nodes:
   - **Webhook** (trigger) - untuk menerima request dari frontend
   - **Gemini AI** node - untuk generate response
   - **Respond to Webhook** - untuk return response

### 2. Update Frontend
Ganti `geminiService.js` untuk hit N8N webhook endpoint:

```javascript
export async function generateGeminiResponse(userMessage, chatHistory = []) {
  const response = await fetch('YOUR_N8N_WEBHOOK_URL', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: userMessage, history: chatHistory })
  });
  const data = await response.json();
  return data.response;
}
```

### Keuntungan N8N:
- ✅ Workflow lebih fleksibel
- ✅ Bisa tambahkan logging, analytics
- ✅ Integrasi dengan service lain (database, CRM, etc)
- ✅ API key tersimpan di server N8N (lebih aman)

## 📞 Support

Jika ada pertanyaan atau kendala, hubungi:
- 📱 WhatsApp: +62 813-2404-3815
- 📧 Email: info@panatanumasagi.com

---

**Happy Coding! 🚀**
