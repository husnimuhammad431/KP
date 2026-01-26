# 🏗️ Architecture Overview

## 📊 System Architecture

### Opsi 1: Direct Gemini API Integration

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │  ┌──────────────┐         ┌──────────────────────┐    │  │
│  │  │   Chatbot    │────────▶│  geminiService.js    │    │  │
│  │  │  Component   │         │                      │    │  │
│  │  │              │◀────────│  - formatHistory()   │    │  │
│  │  │  - UI/UX     │         │  - generateResponse()│    │  │
│  │  │  - Messages  │         │  - isConfigured()    │    │  │
│  │  │  - Input     │         └──────────┬───────────┘    │  │
│  │  └──────────────┘                    │                │  │
│  │                                      │                │  │
│  └──────────────────────────────────────┼────────────────┘  │
│                                         │                   │
└─────────────────────────────────────────┼───────────────────┘
                                          │
                                          │ HTTPS
                                          │
                                          ▼
                        ┌─────────────────────────────┐
                        │   Google Gemini API         │
                        │                             │
                        │  - Model: gemini-1.5-flash  │
                        │  - System Instructions      │
                        │  - Chat History             │
                        └─────────────────────────────┘
```

**Pros:**
- ✅ Simple setup
- ✅ Fast development
- ✅ Direct communication

**Cons:**
- ⚠️ API key exposed di frontend
- ⚠️ Limited control
- ⚠️ No logging/monitoring

---

### Opsi 2: N8N Webhook Integration

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │  ┌──────────────┐         ┌──────────────────────┐    │  │
│  │  │   Chatbot    │────────▶│ n8nGeminiService.js  │    │  │
│  │  │  Component   │         │                      │    │  │
│  │  │              │◀────────│  - formatHistory()   │    │  │
│  │  │  - UI/UX     │         │  - generateResponse()│    │  │
│  │  │  - Messages  │         │  - testConnection()  │    │  │
│  │  │  - Input     │         └──────────┬───────────┘    │  │
│  │  └──────────────┘                    │                │  │
│  │                                      │                │  │
│  └──────────────────────────────────────┼────────────────┘  │
│                                         │                   │
└─────────────────────────────────────────┼───────────────────┘
                                          │
                                          │ HTTPS POST
                                          │ /webhook/chatbot/message
                                          ▼
                        ┌─────────────────────────────┐
                        │      N8N WORKFLOW           │
                        │                             │
                        │  ┌─────────────────────┐   │
                        │  │  1. Webhook Trigger │   │
                        │  └──────────┬──────────┘   │
                        │             │               │
                        │             ▼               │
                        │  ┌─────────────────────┐   │
                        │  │  2. Format Request  │   │
                        │  │     (Function)      │   │
                        │  └──────────┬──────────┘   │
                        │             │               │
                        │             ▼               │
                        │  ┌─────────────────────┐   │
                        │  │  3. Google Gemini   │───┼──▶ Gemini API
                        │  │     (AI Node)       │◀──┼───
                        │  └──────────┬──────────┘   │
                        │             │               │
                        │             ▼               │
                        │  ┌─────────────────────┐   │
                        │  │  4. Format Response │   │
                        │  │     (Function)      │   │
                        │  └──────────┬──────────┘   │
                        │             │               │
                        │             ▼               │
                        │  ┌─────────────────────┐   │
                        │  │  5. Respond to      │   │
                        │  │     Webhook         │   │
                        │  └─────────────────────┘   │
                        │                             │
                        │  Optional:                  │
                        │  - Logging to Database      │
                        │  - Rate Limiting            │
                        │  - Analytics                │
                        │  - Content Moderation       │
                        └─────────────────────────────┘
```

**Pros:**
- ✅ API key secure di server
- ✅ Full logging & monitoring
- ✅ Flexible workflow
- ✅ Easy to add features
- ✅ Rate limiting
- ✅ Analytics

**Cons:**
- ⚠️ Requires N8N setup
- ⚠️ Additional infrastructure
- ⚠️ More complex

---

## 🔄 Data Flow

### Request Flow (User sends message)

```
User Input
    │
    ▼
┌─────────────────┐
│ Chatbot.jsx     │
│ handleSend()    │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│ geminiService.js        │
│ generateGeminiResponse()│
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Format Request          │
│ - Add history           │
│ - Add system instruction│
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Google Gemini API       │
│ POST /generateContent   │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ AI Processing           │
│ - Analyze context       │
│ - Generate response     │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Response                │
│ { text: "..." }         │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Chatbot.jsx             │
│ Display message         │
└─────────────────────────┘
```

### Message Format

**User Message:**
```javascript
{
  role: "user",
  content: "Apa saja layanan yang tersedia?"
}
```

**Gemini History Format:**
```javascript
{
  role: "user",
  parts: [{ text: "Apa saja layanan yang tersedia?" }]
}
```

**Bot Response:**
```javascript
{
  role: "assistant",
  content: "Kami menyediakan berbagai layanan...",
  suggestions: ["Pertanyaan 1", "Pertanyaan 2"]
}
```

---

## 🔐 Security Considerations

### Direct API:
```
Frontend (.env)
    │
    ├─ VITE_GEMINI_API_KEY=xxx
    │
    ▼
Browser (Exposed!)
    │
    ▼
Gemini API
```
⚠️ **Risk:** API key visible di browser DevTools

### N8N Webhook:
```
Frontend (.env)
    │
    ├─ VITE_N8N_WEBHOOK_URL=xxx
    │
    ▼
N8N Server (Secure!)
    │
    ├─ GEMINI_API_KEY=xxx (hidden)
    │
    ▼
Gemini API
```
✅ **Secure:** API key never exposed to client

---

## 📦 Component Structure

```
Chatbot.jsx
├── State Management
│   ├── isOpen (boolean)
│   ├── messages (array)
│   ├── input (string)
│   └── isTyping (boolean)
│
├── Functions
│   ├── handleSend() ────────▶ Call Gemini API
│   ├── findResponse() ──────▶ Fallback responses
│   ├── handleSuggestionClick()
│   └── scrollToBottom()
│
└── UI Components
    ├── Floating Button
    ├── Chat Window
    │   ├── Header (with Gemini badge)
    │   ├── Messages Area
    │   │   ├── User Messages
    │   │   ├── Bot Messages
    │   │   ├── Suggestions
    │   │   └── Typing Indicator
    │   └── Input Area
    │       ├── Text Input
    │       └── Send Button
    └── Animations (Framer Motion)
```

---

## 🎯 Configuration Options

### geminiService.js

```javascript
const generationConfig = {
  temperature: 0.7,      // Creativity (0-1)
  topP: 0.95,           // Diversity
  topK: 40,             // Token selection
  maxOutputTokens: 1024 // Response length
};
```

**Adjust untuk:**
- `temperature` ↑ = More creative, less predictable
- `temperature` ↓ = More focused, more predictable
- `maxOutputTokens` ↑ = Longer responses

### System Instruction

Lokasi: `geminiService.js` line 8-30

Customize untuk:
- Company information
- Services offered
- Response style
- Language preference

---

## 📊 Performance

### Direct API:
- **Response Time:** ~1-3 seconds
- **Latency:** Low (direct connection)
- **Throughput:** Limited by Gemini API quota

### N8N Webhook:
- **Response Time:** ~2-4 seconds
- **Latency:** Medium (extra hop)
- **Throughput:** Can add caching/rate limiting

---

## 🔄 Fallback Strategy

```
User sends message
    │
    ▼
Try Gemini API
    │
    ├─ Success ──────▶ Return AI response
    │
    └─ Fail
        │
        ▼
    Check error type
        │
        ├─ API Key Invalid ──▶ Show config error
        │
        ├─ Network Error ────▶ Retry once
        │
        └─ Other Error ──────▶ Use local fallback
                                    │
                                    ▼
                              findResponse()
                                    │
                                    ▼
                              Return keyword-based
                              response
```

---

## 📞 Support

Jika ada pertanyaan tentang arsitektur:
- 📱 WhatsApp: +62 813-2404-3815
- 📧 Email: info@panatanumasagi.com

---

**Architecture by Panata Numasagi 🏗️**
