# WhatsApp Lead Manager

> **Compliant WhatsApp Cloud API solution to avoid account blocks while managing leads**

## 🎯 Problem This Solves

If you're getting blocked by WhatsApp for sending bulk messages to leads, this solution helps you:
- ✅ Use approved message templates (required by WhatsApp)
- ✅ Add smart delays between messages (prevents spam detection)
- ✅ Rotate message variations (avoids identical bulk messages)
- ✅ Stay compliant with WhatsApp Business policies
- ✅ Receive and respond to messages in real-time

## 📋 Prerequisites

Before you start, you need:

1. **Meta Business Account** - [Create one here](https://business.facebook.com/)
2. **WhatsApp Business API Access** - Set up in Meta Developer Console
3. **Approved Message Templates** - Created in Meta Business Suite
4. **Node.js** - Version 18 or higher

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and fill in your credentials:
```env
PHONE_NUMBER_ID=your_phone_number_id_here
ACCESS_TOKEN=your_permanent_access_token_here
TEMPLATE_GREETING_1=lead_greeting_v1
# ... etc
```

**Where to find these values:**
- `PHONE_NUMBER_ID`: Meta Developer Console → Your App → WhatsApp → Getting Started
- `ACCESS_TOKEN`: Meta Business Settings → System Users → Generate Token
- Template names: Meta Business Suite → WhatsApp Manager → Message Templates

### Step 3: Create Message Templates

**CRITICAL:** You MUST create and get approval for message templates before sending messages.

1. Go to [Meta Business Suite](https://business.facebook.com/)
2. Navigate to **WhatsApp Manager** → **Message Templates**
3. Create templates using the examples in `WHATSAPP_SETUP_GUIDE.md`
4. Wait for approval (usually 24-48 hours)

### Step 4: Test Your Setup

```bash
npm test
```

This will:
- Verify your configuration
- Send a test message to your phone
- Confirm everything is working

### Step 5: Start the Application

```bash
npm start
```

This starts the webhook server to receive incoming messages.

## 📖 Usage

### Processing Leads

Edit `src/index.js` and uncomment the lead processing section:

```javascript
const leadManager = new LeadManager();

const leads = [
  {
    phone: '1234567890', // Country code + number, no +
    name: 'John Doe',
    source: 'Facebook Ad',
    inquiry: 'Product pricing'
  }
];

await leadManager.processLeadBatch(leads);
```

### Integrating with Your CRM

You can integrate this with any lead source:

```javascript
// Example: Fetch leads from your database
const leads = await fetchLeadsFromDatabase();

// Process them with proper delays
const results = await leadManager.processLeadBatch(leads);

// Handle results
console.log(`Sent: ${results.success.length}`);
console.log(`Failed: ${results.failed.length}`);
```

### Receiving Messages

The webhook server automatically:
- Receives incoming messages
- Marks them as read
- Logs them for your sales team
- Handles opt-outs

Customize the webhook behavior in `src/webhook.js`.

## 🛡️ Best Practices

### DO's ✅

1. **Always use templates** for business-initiated messages
2. **Add delays** between messages (30-60 seconds minimum)
3. **Personalize** with lead name and details
4. **Rotate templates** to avoid identical messages
5. **Monitor quality rating** in WhatsApp Manager
6. **Respond within 24 hours** to keep conversation window open

### DON'Ts ❌

1. **Don't send identical messages** in bulk
2. **Don't send too quickly** (< 30 seconds apart)
3. **Don't ignore opt-outs**
4. **Don't use promotional content** in UTILITY templates
5. **Don't exceed rate limits**

## 🔧 Configuration

### Rate Limiting

Adjust delays in `.env`:
```env
MIN_DELAY_SECONDS=30  # Minimum delay between messages
MAX_DELAY_SECONDS=60  # Maximum delay (randomized)
```

### Templates

Add more templates in `.env`:
```env
TEMPLATE_GREETING_1=lead_greeting_v1
TEMPLATE_GREETING_2=lead_greeting_morning
TEMPLATE_ACKNOWLEDGMENT=lead_acknowledgment
```

The system will rotate through available templates.

## 📊 Monitoring

### Check Quality Rating

1. Go to **WhatsApp Manager** → **Insights**
2. Monitor:
   - Quality Rating (should be GREEN)
   - Message Status
   - Block Rate (should be < 1%)

### If Quality Rating Drops:

- **Red**: STOP sending immediately, review your messages
- **Yellow**: Reduce volume, improve personalization
- **Green**: You're good!

## 🌐 Setting Up Webhook

For the webhook to receive messages, you need a public URL:

### Option 1: ngrok (for testing)

```bash
# Install ngrok
npm install -g ngrok

# Start your app
npm start

# In another terminal, expose port 3000
ngrok http 3000
```

Copy the ngrok URL (e.g., `https://abc123.ngrok.io`) and use it in Meta:

1. Meta Developer Console → Your App → WhatsApp → Configuration
2. Webhook URL: `https://abc123.ngrok.io/webhook`
3. Verify Token: (from your `.env` file)
4. Subscribe to `messages` field

### Option 2: Production Server

Deploy to a server with a public URL (Heroku, AWS, DigitalOcean, etc.)

## 💰 Pricing

**WhatsApp Cloud API:**
- First 1,000 conversations/month: **FREE**
- After that: ~$0.005 - $0.09 per conversation (varies by country)

Much cheaper than getting blocked and losing business!

## 🆘 Troubleshooting

### "Template not found"
- Make sure template is approved in Meta Business Suite
- Check template name matches exactly in `.env`

### "Invalid phone number"
- Use format: country code + number, no + or spaces
- Example: `1234567890` not `+1 234-567-890`

### "Message failed to send"
- Check access token is valid
- Verify phone number is registered with WhatsApp Business API
- Ensure you're not exceeding rate limits

### "Webhook not receiving messages"
- Verify webhook URL is public and accessible
- Check verify token matches
- Ensure you subscribed to `messages` field

## 📚 Resources

- [WhatsApp Cloud API Docs](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [Message Templates Guide](https://developers.facebook.com/docs/whatsapp/message-templates)
- [WhatsApp Business Policy](https://www.whatsapp.com/legal/business-policy)

## 🤝 Support

For issues or questions:
1. Check `WHATSAPP_SETUP_GUIDE.md` for detailed setup instructions
2. Review Meta's documentation
3. Contact Meta Business Support

## 📝 License

MIT

---

**Remember:** The key to avoiding blocks is using approved templates, adding delays, and personalizing messages. Never send identical bulk messages!
