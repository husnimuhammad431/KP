# 🔄 Integrasi Chatbot dengan N8N + Gemini AI

Panduan lengkap untuk mengintegrasikan chatbot dengan Gemini AI menggunakan N8N sebagai middleware.

## 🎯 Keuntungan Menggunakan N8N

1. **Keamanan Lebih Baik** - API key tersimpan di server N8N, tidak exposed di frontend
2. **Workflow Fleksibel** - Bisa tambahkan logging, analytics, moderation, dll
3. **Integrasi Multi-Service** - Mudah connect dengan database, CRM, email, dll
4. **Rate Limiting** - Kontrol penggunaan API lebih baik
5. **Monitoring** - Track semua request dan response

## 📋 Prerequisites

- N8N instance (self-hosted atau N8N Cloud)
- Gemini API Key dari [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🚀 Setup N8N Workflow

### Step 1: Buat Workflow Baru di N8N

1. Login ke N8N dashboard
2. Klik "Create New Workflow"
3. Beri nama: "Shopware House Chatbot - Gemini AI"

### Step 2: Tambahkan Nodes

#### Node 1: Webhook (Trigger)
```
Node: Webhook
HTTP Method: POST
Path: /chatbot/message
Authentication: None (atau tambahkan auth jika perlu)
Response Mode: Last Node
```

**Expected Request Body:**
```json
{
  "message": "Halo, apa saja layanan yang tersedia?",
  "history": [
    {
      "role": "user",
      "parts": [{"text": "Halo"}]
    },
    {
      "role": "model",
      "parts": [{"text": "Halo! Ada yang bisa saya bantu?"}]
    }
  ]
}
```

#### Node 2: Function (Format Request)
```javascript
// Format data untuk Gemini API
const message = $json.message;
const history = $json.history || [];

// System instruction
const systemInstruction = `Kamu adalah AI Assistant untuk Panata Numasagi, sebuah perusahaan yang bergerak di bidang teknologi dan e-commerce.

Informasi Perusahaan:
- Nama: Panata Numasagi
- Lokasi: Garut, Jawa Barat
- Kontak WhatsApp: +62 813-2404-3815
- Email: info@panatanumasagi.com

Layanan yang ditawarkan:
1. Hardware & Software Solutions
2. E-commerce Development
3. System Integration
4. Technical Support 24/7

Tugas kamu:
- Jawab pertanyaan dengan ramah dan profesional dalam Bahasa Indonesia
- Berikan informasi akurat tentang layanan perusahaan
- Jika ditanya harga, arahkan untuk menghubungi tim sales
- Gunakan emoji secukupnya untuk membuat percakapan lebih friendly`;

return {
  json: {
    message: message,
    history: history,
    systemInstruction: systemInstruction
  }
};
```

#### Node 3: HTTP Request (Call Gemini API)
```
Node: HTTP Request
Method: POST
URL: https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
Authentication: Generic Credential Type
  - Header Auth
  - Name: x-goog-api-key
  - Value: {{ $credentials.geminiApiKey }}

Body (JSON):
{
  "contents": {{ $json.history }},
  "systemInstruction": {
    "parts": [
      {
        "text": "{{ $json.systemInstruction }}"
      }
    ]
  },
  "generationConfig": {
    "temperature": 0.7,
    "topP": 0.95,
    "topK": 40,
    "maxOutputTokens": 1024
  }
}
```

**Atau gunakan N8N Gemini Node jika tersedia:**
```
Node: Google Gemini
Operation: Generate Content
Model: gemini-1.5-flash
Prompt: {{ $json.message }}
System Instruction: {{ $json.systemInstruction }}
Temperature: 0.7
Max Tokens: 1024
```

#### Node 4: Function (Format Response)
```javascript
// Extract response dari Gemini
const geminiResponse = $json.candidates[0].content.parts[0].text;

return {
  json: {
    response: geminiResponse,
    timestamp: new Date().toISOString(),
    model: "gemini-1.5-flash"
  }
};
```

#### Node 5: Respond to Webhook
```
Node: Respond to Webhook
Response Code: 200
Response Body: {{ $json }}
```

### Step 3: Tambahkan Error Handling

Tambahkan **Error Trigger** node untuk handle errors:

```javascript
// Error Handler Function
const errorMessage = $json.error?.message || "Terjadi kesalahan";

return {
  json: {
    response: "Maaf, saya mengalami kendala teknis. Silakan coba lagi atau hubungi kami langsung di:\n📱 WhatsApp: +62 813-2404-3815\n📧 Email: info@panatanumasagi.com",
    error: errorMessage,
    timestamp: new Date().toISOString()
  }
};
```

### Step 4: (Optional) Tambahkan Logging

Tambahkan node untuk logging ke database atau file:

```
Node: Postgres / MySQL / MongoDB
Operation: Insert
Table: chatbot_logs
Data:
  - user_message: {{ $json.message }}
  - bot_response: {{ $json.response }}
  - timestamp: {{ $json.timestamp }}
  - session_id: {{ $json.sessionId }}
```

## 🔧 Update Frontend Service

Buat file baru: `src/services/n8nGeminiService.js`

```javascript
/**
 * N8N Gemini Service
 * Menggunakan N8N sebagai middleware untuk Gemini AI
 */

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || "https://your-n8n-instance.com/webhook/chatbot/message";

/**
 * Generate response from Gemini via N8N
 * @param {string} userMessage - User's message
 * @param {Array} chatHistory - Previous chat history
 * @returns {Promise<string>} - AI response
 */
export async function generateGeminiResponse(userMessage, chatHistory = []) {
  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
        history: formatChatHistory(chatHistory),
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error("Error calling N8N webhook:", error);
    
    // Fallback response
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
    .filter(msg => msg.role !== "system")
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
  return N8N_WEBHOOK_URL && !N8N_WEBHOOK_URL.includes("your-n8n-instance");
}
```

## 🌍 Update Environment Variables

Update file `.env`:

```env
# N8N Webhook URL
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot/message

# Atau jika menggunakan N8N Cloud:
# VITE_N8N_WEBHOOK_URL=https://your-workspace.app.n8n.cloud/webhook/chatbot/message
```

## 🔐 Keamanan (Production)

### 1. Tambahkan Authentication di N8N Webhook

**Option A: Header Auth**
```javascript
// Di N8N Webhook node, enable authentication
// Di frontend, tambahkan header:
headers: {
  "Content-Type": "application/json",
  "X-API-Key": import.meta.env.VITE_N8N_API_KEY
}
```

**Option B: HMAC Signature**
```javascript
// Generate signature di frontend
const signature = await generateHMAC(requestBody, secret);

// Verify di N8N Function node
const isValid = verifyHMAC(requestBody, signature, secret);
if (!isValid) {
  return { error: "Invalid signature" };
}
```

### 2. Rate Limiting

Tambahkan node untuk rate limiting:

```javascript
// Check rate limit
const userIP = $json.headers['x-forwarded-for'] || $json.headers['x-real-ip'];
const rateLimitKey = `ratelimit:${userIP}`;

// Implementasi dengan Redis atau memory cache
// Max 10 requests per minute
```

### 3. Content Moderation

Tambahkan node untuk filter konten tidak pantas:

```javascript
// Simple keyword filter
const bannedWords = ['spam', 'abuse', ...];
const message = $json.message.toLowerCase();

if (bannedWords.some(word => message.includes(word))) {
  return {
    json: {
      response: "Maaf, pesan Anda tidak dapat diproses.",
      blocked: true
    }
  };
}
```

## 📊 Monitoring & Analytics

### Tambahkan Analytics Node

```javascript
// Track metrics
const metrics = {
  timestamp: new Date().toISOString(),
  message_length: $json.message.length,
  response_length: $json.response.length,
  processing_time: Date.now() - $json.startTime,
  user_session: $json.sessionId
};

// Send to analytics service (Google Analytics, Mixpanel, dll)
```

## 🧪 Testing

Test N8N webhook dengan curl:

```bash
curl -X POST https://your-n8n-instance.com/webhook/chatbot/message \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Halo, apa saja layanan yang tersedia?",
    "history": []
  }'
```

Expected response:
```json
{
  "response": "Halo! 👋 Kami menyediakan berbagai layanan...",
  "timestamp": "2026-01-26T05:30:00.000Z",
  "model": "gemini-1.5-flash"
}
```

## 🚀 Deployment

### Self-Hosted N8N
```bash
# Using Docker
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### N8N Cloud
1. Sign up di [n8n.cloud](https://n8n.cloud)
2. Create workspace
3. Import workflow JSON
4. Activate workflow
5. Copy webhook URL

## 📝 Workflow JSON Export

Setelah selesai setup, export workflow sebagai JSON dan simpan di:
```
c:\Users\husni\Downloads\kphusni\shopware-house\n8n-workflows\chatbot-gemini.json
```

## 🔄 Migration dari Direct API ke N8N

1. Backup `geminiService.js` → `geminiService.backup.js`
2. Replace dengan `n8nGeminiService.js`
3. Update import di `Chatbot.jsx`
4. Update `.env` dengan N8N webhook URL
5. Test thoroughly
6. Deploy!

## 📞 Support

Jika ada pertanyaan atau kendala:
- 📱 WhatsApp: +62 813-2404-3815
- 📧 Email: info@panatanumasagi.com

---

**Happy Automating! 🚀**
