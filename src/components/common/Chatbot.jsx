import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, MessageCircle, X, Sparkles } from "lucide-react";
import { generateGeminiResponse, formatChatHistory, isGeminiConfigured } from "@/services/geminiService";

// Simplified knowledge base for floating chatbot
const quickResponses = {
  "layanan": "Kami menyediakan:\n• Hardware & Software Solutions\n• E-commerce Development\n• System Integration\n• Technical Support 24/7\n\nIngin tahu lebih detail?",
  "harga": "Untuk penawaran harga yang akurat, silakan hubungi tim kami di:\n📱 WhatsApp: +62 813-2404-3815\n📧 Email: info@panatanumasagi.com",
  "kontak": "Hubungi Kami:\n📱 WhatsApp: +62 813-2404-3815\n📧 Email: info@panatanumasagi.com\n📍 Garut, Jawa Barat",
};

const suggestedQuestions = [
  "Apa saja layanan yang tersedia?",
  "Bagaimana cara menghubungi?",
  "Berapa estimasi harga?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Halo! 👋 Ada yang bisa saya bantu?\n\nSaya bisa membantu dengan informasi tentang layanan kami.",
      suggestions: suggestedQuestions,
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
      
      return `${timeGreeting}! 👋\n\nSenang bertemu dengan Anda! Saya AI Assistant dari Panata Numasagi.\n\nAda yang bisa saya bantu hari ini?`;
    }
    
    for (const [key, response] of Object.entries(quickResponses)) {
      if (lowerInput.includes(key)) {
        return response;
      }
    }
    
    return "Terima kasih atas pertanyaannya! Untuk informasi lebih lengkap, silakan kunjungi halaman Chat AI kami atau hubungi:\n📱 WhatsApp: +62 813-2404-3815";
  };

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      // Check if Gemini is configured
      if (isGeminiConfigured()) {
        // Use Gemini AI
        const history = formatChatHistory(messages);
        const response = await generateGeminiResponse(text, history);
        
        const botMessage = {
          role: "assistant",
          content: response,
          suggestions: suggestedQuestions,
        };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        // Fallback to local responses if API not configured
        setTimeout(() => {
          const response = findResponse(text);
          const botMessage = {
            role: "assistant",
            content: response + "\n\n💡 *Tip: Konfigurasikan Gemini API untuk pengalaman chat yang lebih baik!*",
            suggestions: suggestedQuestions,
          };
          setMessages((prev) => [...prev, botMessage]);
        }, 800);
      }
    } catch (error) {
      console.error("Error in handleSend:", error);
      // Fallback to local response on error
      const response = findResponse(text);
      const botMessage = {
        role: "assistant",
        content: response,
        suggestions: suggestedQuestions,
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleSend(suggestion);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="absolute inset-0 rounded-full bg-blue-600 animate-ping opacity-20"></span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-[calc(100%-2rem)] md:w-96 h-[80vh] md:h-[600px] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">AI Assistant</h3>
                    {isGeminiConfigured() && (
                      <div className="flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        <span className="text-[10px] font-medium">Gemini</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-blue-100">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}
                  <div className="flex flex-col gap-2 max-w-[75%]">
                    <div
                      className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white rounded-tr-none"
                          : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none"
                      }`}
                    >
                      {msg.content}
                    </div>
                    {msg.role === "assistant" && msg.suggestions && (
                      <div className="flex flex-wrap gap-1">
                        {msg.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs px-2 py-1 bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 rounded-full transition-colors"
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
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-200">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ketik pesan..."
                  className="flex-1 rounded-xl border-slate-200"
                />
                <Button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl px-4"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
