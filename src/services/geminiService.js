import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
// IMPORTANT: Ganti dengan API Key Anda dari https://makersuite.google.com/app/apikey
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "YOUR_API_KEY_HERE";
const genAI = new GoogleGenerativeAI(API_KEY);

// System instruction untuk chatbot
const SYSTEM_INSTRUCTION = `Kamu adalah AI Assistant untuk Panata Numasagi, sebuah perusahaan yang bergerak di bidang teknologi dan e-commerce.

Informasi Perusahaan:
- Nama: Panata Numasagi
- Lokasi: Garut, Jawa Barat
- Kontak WhatsApp: +62 813-2404-3815
- Email: info@panatanumasagi.com

Layanan yang ditawarkan:
1. Hardware & Software Solutions - Penyediaan perangkat keras dan lunak berkualitas
2. E-commerce Development - Pengembangan platform e-commerce modern
3. System Integration - Integrasi sistem untuk efisiensi bisnis
4. Technical Support 24/7 - Dukungan teknis sepanjang waktu

Tugas kamu:
- Jawab pertanyaan dengan ramah dan profesional dalam Bahasa Indonesia
- Berikan informasi akurat tentang layanan perusahaan
- Jika ditanya harga, arahkan untuk menghubungi tim sales
- Jika pertanyaan di luar scope, tetap bantu dengan sopan dan arahkan ke kontak yang tepat
- Gunakan emoji secukupnya untuk membuat percakapan lebih friendly

Gaya komunikasi:
- Ramah dan profesional
- Gunakan bahasa Indonesia yang baik
- Singkat tapi informatif
- Responsif terhadap kebutuhan customer`;

/**
 * Generate response from Gemini AI
 * @param {string} userMessage - User's message
 * @param {Array} chatHistory - Previous chat history (optional)
 * @returns {Promise<string>} - AI response
 */
export async function generateGeminiResponse(userMessage, chatHistory = []) {
  try {
    // Use Gemini 1.5 Flash (with full model path)
    const model = genAI.getGenerativeModel({
      model: "models/gemini-1.5-flash",
    });

    // Build prompt with system instruction and context
    let prompt = SYSTEM_INSTRUCTION + "\n\n";
    
    // Add chat history for context (simplified)
    if (chatHistory.length > 0) {
      chatHistory.forEach(msg => {
        const role = msg.role === "model" ? "Assistant" : "User";
        prompt += `${role}: ${msg.parts[0].text}\n`;
      });
    }
    
    // Add current user message
    prompt += `User: ${userMessage}\nAssistant:`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error("Error generating Gemini response:", error);
    
    // Fallback response jika API error
    if (error.message?.includes("API_KEY")) {
      return "⚠️ Maaf, terjadi kesalahan konfigurasi. Silakan hubungi administrator atau langsung hubungi kami di WhatsApp: +62 813-2404-3815";
    }
    
    return "Maaf, saya mengalami kendala teknis. Silakan coba lagi atau hubungi kami langsung di:\n📱 WhatsApp: +62 813-2404-3815\n📧 Email: info@panatanumasagi.com";
  }
}

/**
 * Convert chat messages to Gemini history format
 * @param {Array} messages - Array of message objects {role, content}
 * @returns {Array} - Formatted history for Gemini
 */
export function formatChatHistory(messages) {
  return messages
    .slice(1) // Skip the first message (welcome message from assistant)
    .filter(msg => msg.role !== "system") // Remove system messages
    .map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));
}

/**
 * Check if API key is configured
 * @returns {boolean}
 */
export function isGeminiConfigured() {
  return API_KEY && API_KEY !== "YOUR_API_KEY_HERE";
}
