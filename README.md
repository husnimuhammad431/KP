# 🏠 Shopware House - E-Commerce Platform

Modern e-commerce platform untuk Panata Numasagi dengan integrasi AI chatbot menggunakan Google Gemini.

## ✨ Features

- 🛍️ **E-Commerce Platform** - Katalog produk lengkap dengan kategori
- 🤖 **AI Chatbot** - Integrasi dengan Google Gemini AI untuk customer support
- 📱 **Responsive Design** - Optimized untuk desktop dan mobile
- 🎨 **Modern UI/UX** - Menggunakan Tailwind CSS dan Framer Motion
- 📧 **Contact Form** - Integrasi dengan EmailJS
- 🚀 **Fast Performance** - Built with Vite dan React 19

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm atau yarn

### Installation

```bash
# Clone repository
git clone <repository-url>
cd shopware-house

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env dan tambahkan API keys

# Run development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## 🤖 AI Chatbot Integration

Chatbot terintegrasi dengan **Google Gemini AI** untuk memberikan pengalaman customer support yang lebih baik.

### Setup Gemini AI (Opsi 1: Direct API)

1. Dapatkan API key dari [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Tambahkan ke `.env`:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
3. Restart dev server

📚 **Dokumentasi lengkap:** [GEMINI_INTEGRATION.md](./GEMINI_INTEGRATION.md)

### Setup via N8N (Opsi 2: Recommended for Production)

1. Setup N8N workflow (lihat [N8N_INTEGRATION.md](./N8N_INTEGRATION.md))
2. Import workflow dari `n8n-workflows/chatbot-gemini.json`
3. Tambahkan webhook URL ke `.env`:
   ```env
   VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot/message
   ```

📚 **Dokumentasi lengkap:** [N8N_INTEGRATION.md](./N8N_INTEGRATION.md)

## 📁 Project Structure

```
shopware-house/
├── src/
│   ├── components/       # React components
│   │   ├── common/      # Shared components (Navbar, Footer, Chatbot)
│   │   └── home/        # Home page components
│   ├── Pages/           # Page components
│   ├── services/        # API services (Gemini, N8N)
│   └── App.jsx          # Main app component
├── n8n-workflows/       # N8N workflow templates
├── public/              # Static assets
└── .env                 # Environment variables (create from .env.example)
```

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** Radix UI
- **Icons:** Lucide React
- **AI Integration:** Google Gemini AI
- **Automation:** N8N (optional)
- **Email Service:** EmailJS

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 🌐 Deployment

### Build untuk Production

```bash
npm run build
```

Output akan ada di folder `dist/`

### Deploy ke Vercel/Netlify

1. Connect repository ke platform
2. Set environment variables di dashboard
3. Deploy!

**Environment variables yang dibutuhkan:**
- `VITE_GEMINI_API_KEY` (jika menggunakan direct API)
- `VITE_N8N_WEBHOOK_URL` (jika menggunakan N8N)
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## 📚 Documentation

- [Gemini Integration Guide](./GEMINI_INTEGRATION.md)
- [N8N Integration Guide](./N8N_INTEGRATION.md)
- [N8N Workflows](./n8n-workflows/README.md)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

**Panata Numasagi**
- 📱 WhatsApp: +62 813-2404-3815
- 📧 Email: info@panatanumasagi.com
- 📍 Garut, Jawa Barat

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ by Panata Numasagi**
