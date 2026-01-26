# N8N Workflows

Folder ini berisi workflow N8N untuk integrasi chatbot dengan Gemini AI.

## 📁 Files

- **`chatbot-gemini.json`** - Workflow utama untuk chatbot dengan Gemini AI

## 🚀 Cara Import Workflow

### 1. Via N8N UI

1. Login ke N8N dashboard
2. Klik menu "Workflows" di sidebar
3. Klik tombol "Import from File" atau "Import from URL"
4. Pilih file `chatbot-gemini.json`
5. Klik "Import"

### 2. Via N8N CLI (Self-hosted)

```bash
# Copy file ke N8N workflows directory
cp chatbot-gemini.json ~/.n8n/workflows/

# Restart N8N
docker restart n8n
```

## ⚙️ Setup Setelah Import

1. **Konfigurasi Credentials**
   - Buka workflow yang sudah diimport
   - Klik node "Google Gemini"
   - Klik "Create New Credential"
   - Masukkan Gemini API Key
   - Save

2. **Activate Workflow**
   - Toggle switch "Active" di kanan atas
   - Workflow siap digunakan

3. **Copy Webhook URL**
   - Klik node "Webhook"
   - Copy "Production URL"
   - Paste ke `.env` sebagai `VITE_N8N_WEBHOOK_URL`

## 🧪 Test Workflow

### Via N8N UI

1. Klik tombol "Execute Workflow" di kanan atas
2. Klik node "Webhook"
3. Klik "Listen for Test Event"
4. Kirim test request dari frontend atau via curl

### Via cURL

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
  "model": "gemini-1.5-flash",
  "processingTime": 1234,
  "success": true
}
```

## 🔧 Customization

### Mengubah System Instruction

Edit node "Format Request", bagian `systemInstruction`:

```javascript
const systemInstruction = `Your custom instruction here...`;
```

### Menambahkan Logging

Tambahkan node baru setelah "Format Response":

1. Tambahkan node "HTTP Request" atau "Database"
2. Configure untuk save logs
3. Connect dari "Format Response"

### Menambahkan Rate Limiting

Tambahkan node "Function" sebelum "Google Gemini":

```javascript
// Simple in-memory rate limiting
const userIP = $input.item.json.headers['x-forwarded-for'];
// Implement rate limit logic
```

## 📊 Monitoring

### View Execution History

1. Buka workflow
2. Klik tab "Executions" di bawah
3. Lihat semua execution history dengan status dan duration

### Setup Alerts

1. Tambahkan node "Send Email" atau "Slack" di error path
2. Configure untuk send alert jika ada error

## 🔐 Security Best Practices

1. **Enable Authentication**
   - Klik node "Webhook"
   - Enable "Authentication"
   - Pilih "Header Auth"
   - Set header name dan value

2. **Use HTTPS**
   - Pastikan N8N instance menggunakan HTTPS
   - Jangan expose HTTP endpoint

3. **Rate Limiting**
   - Implement rate limiting untuk prevent abuse
   - Use Redis atau in-memory cache

4. **Input Validation**
   - Validate input di "Format Request" node
   - Sanitize user input

## 📚 Resources

- [N8N Documentation](https://docs.n8n.io/)
- [Google Gemini API](https://ai.google.dev/docs)
- [N8N Community](https://community.n8n.io/)

## 🆘 Troubleshooting

### Workflow tidak aktif
- Pastikan toggle "Active" sudah ON
- Check credentials sudah dikonfigurasi

### Webhook tidak menerima request
- Check webhook URL sudah benar
- Pastikan N8N instance accessible dari internet
- Check firewall settings

### Gemini API error
- Verify API key valid
- Check API quota
- Review error message di execution log

## 📞 Support

Jika ada pertanyaan atau kendala:
- 📱 WhatsApp: +62 813-2404-3815
- 📧 Email: info@panatanumasagi.com

---

**Happy Automating! 🚀**
