/**
 * N8N Gemini Service
 * Alternative service untuk menggunakan N8N sebagai middleware untuk Gemini AI
 * 
 * Untuk menggunakan service ini:
 * 1. Setup N8N workflow sesuai panduan di N8N_INTEGRATION.md
 * 2. Update .env dengan VITE_N8N_WEBHOOK_URL
 * 3. Replace import di Chatbot.jsx dari geminiService ke n8nGeminiService
 */

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || "";
const N8N_API_KEY = import.meta.env.VITE_N8N_API_KEY || ""; // Optional: untuk authentication

/**
 * Generate response from Gemini via N8N webhook
 * @param {string} userMessage - User's message
 * @param {Array} chatHistory - Previous chat history in Gemini format
 * @returns {Promise<string>} - AI response
 */
export async function generateGeminiResponse(userMessage, chatHistory = []) {
  try {
    // Validate webhook URL
    if (!N8N_WEBHOOK_URL || N8N_WEBHOOK_URL.includes("your-n8n-instance")) {
      throw new Error("N8N webhook URL not configured");
    }

    // Prepare request headers
    const headers = {
      "Content-Type": "application/json",
    };

    // Add API key if configured
    if (N8N_API_KEY) {
      headers["X-API-Key"] = N8N_API_KEY;
    }

    // Call N8N webhook
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        message: userMessage,
        history: chatHistory,
        timestamp: new Date().toISOString(),
        // Optional: tambahkan metadata lain
        metadata: {
          source: "shopware-house-chatbot",
          version: "1.0.0",
        },
      }),
    });

    // Check response status
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`N8N webhook error: ${response.status} - ${errorText}`);
    }

    // Parse response
    const data = await response.json();
    
    // Return the response text
    return data.response || data.text || "Maaf, tidak ada respons dari server.";
  } catch (error) {
    console.error("Error calling N8N webhook:", error);
    
    // Fallback response dengan informasi error
    if (error.message?.includes("not configured")) {
      return "⚠️ N8N webhook belum dikonfigurasi. Silakan setup N8N workflow terlebih dahulu atau hubungi administrator.\n\n📱 WhatsApp: +62 813-2404-3815";
    }
    
    return "Maaf, saya mengalami kendala teknis saat menghubungi server. Silakan coba lagi atau hubungi kami langsung di:\n📱 WhatsApp: +62 813-2404-3815\n📧 Email: info@panatanumasagi.com";
  }
}

/**
 * Convert chat messages to Gemini history format
 * @param {Array} messages - Array of message objects {role, content}
 * @returns {Array} - Formatted history for Gemini
 */
export function formatChatHistory(messages) {
  return messages
    .filter(msg => msg.role !== "system") // Remove system messages
    .map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));
}

/**
 * Check if N8N is configured
 * @returns {boolean}
 */
export function isGeminiConfigured() {
  return N8N_WEBHOOK_URL && 
         !N8N_WEBHOOK_URL.includes("your-n8n-instance") &&
         N8N_WEBHOOK_URL.startsWith("http");
}

/**
 * Test N8N webhook connection
 * @returns {Promise<boolean>} - true if connection successful
 */
export async function testN8NConnection() {
  try {
    const response = await generateGeminiResponse("test");
    return response && !response.includes("kendala teknis");
  } catch (error) {
    console.error("N8N connection test failed:", error);
    return false;
  }
}

/**
 * Get N8N webhook status
 * @returns {Object} - Status information
 */
export function getN8NStatus() {
  return {
    configured: isGeminiConfigured(),
    webhookUrl: N8N_WEBHOOK_URL ? N8N_WEBHOOK_URL.replace(/\/[^/]+$/, "/***") : "Not configured",
    hasApiKey: !!N8N_API_KEY,
  };
}
