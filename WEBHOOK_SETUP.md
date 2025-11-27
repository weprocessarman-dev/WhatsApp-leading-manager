# 🔗 Webhook Setup Guide

## Quick Fix for "Webhook Verification Failed"

Follow these steps in order:

---

## Step 1: Ensure Your Server is Running

Your server should already be running. If not:

```bash
npm start
```

You should see:
```
🚀 Webhook server running on port 3000
📍 Webhook URL: http://localhost:3000/webhook
```

---

## Step 2: Install and Run ngrok

### Install ngrok:
- **Option 1:** Download from https://ngrok.com/download
- **Option 2:** Via Chocolatey: `choco install ngrok`
- **Option 3:** Via Scoop: `scoop install ngrok`

### Run ngrok:
Open a **NEW terminal window** and run:

```bash
ngrok http 3000
```

You'll see output like:
```
Forwarding    https://abc123.ngrok.io -> http://localhost:3000
```

**IMPORTANT:** Copy the `https://` URL (e.g., `https://abc123.ngrok.io`)

---

## Step 3: Configure Your Webhook Verify Token

1. Open your `.env` file
2. Find or add this line:
   ```
   WEBHOOK_VERIFY_TOKEN=my_secure_webhook_token_12345
   ```
3. **Remember this exact token** - you'll need it in Meta

**Note:** You can use any secure random string. Example: `my_secure_webhook_token_12345`

---

## Step 4: Configure Webhook in Meta Developer Console

1. Go to: https://developers.facebook.com/apps
2. Select your WhatsApp app
3. Click **WhatsApp** → **Configuration** (left sidebar)
4. In the **Webhook** section, click **Edit**

### Enter these values:

**Callback URL:**
```
https://YOUR-NGROK-URL.ngrok.io/webhook
```
Replace `YOUR-NGROK-URL` with the URL from ngrok (Step 2)

**Verify Token:**
```
my_secure_webhook_token_12345
```
Use the EXACT same token from your `.env` file (Step 3)

5. Click **Verify and Save**

---

## Step 5: Subscribe to Webhook Fields

After verification succeeds:

1. Scroll down to **Webhook fields**
2. Click **Manage** next to your WhatsApp Business Account
3. Subscribe to:
   - ✅ **messages** (required)
   - ✅ **message_template_status_update** (optional but recommended)

4. Click **Save**

---

## ✅ Verification Success!

If everything is configured correctly, you should see:
- ✅ Green checkmark in Meta console
- ✅ In your terminal: `✅ Webhook verified`

---

## 🔧 Troubleshooting

### Still getting "Webhook verification failed"?

**Check 1: Server is running**
```bash
# Test locally
curl http://localhost:3000/health
# Should return: {"status":"ok","timestamp":"..."}
```

**Check 2: ngrok is running**
```bash
# Test ngrok URL
curl https://YOUR-NGROK-URL.ngrok.io/health
# Should return: {"status":"ok","timestamp":"..."}
```

**Check 3: Tokens match EXACTLY**
- Token in `.env` file
- Token in Meta webhook configuration
- They must be identical (case-sensitive)

**Check 4: URL format is correct**
```
✅ CORRECT: https://abc123.ngrok.io/webhook
❌ WRONG:   http://abc123.ngrok.io/webhook  (http instead of https)
❌ WRONG:   https://abc123.ngrok.io         (missing /webhook)
❌ WRONG:   https://localhost:3000/webhook  (localhost not accessible)
```

---

## 🔄 When ngrok URL Changes

**Problem:** ngrok gives you a new URL each time you restart it (on free plan)

**Solution:** Each time you restart ngrok:
1. Copy the new ngrok URL
2. Update it in Meta Developer Console → WhatsApp → Configuration → Webhook
3. Click **Verify and Save** again

**Better Solution:** Upgrade to ngrok paid plan for a permanent URL

---

## 📝 Testing Your Webhook

Once verified, test it:

1. Send a message to your WhatsApp Business number from your personal WhatsApp
2. Check your terminal - you should see:
   ```
   📨 Incoming message from [Name] ([Phone])
      Message: [Your message]
   ```

---

## 🎯 Quick Reference

| Item | Value |
|------|-------|
| Local Server | http://localhost:3000 |
| Webhook Endpoint | /webhook |
| Health Check | /health |
| ngrok Command | `ngrok http 3000` |
| Webhook URL Format | `https://[ngrok-url].ngrok.io/webhook` |

---

## 🚨 Important Notes

1. **Keep both terminals running:**
   - Terminal 1: `npm start` (your server)
   - Terminal 2: `ngrok http 3000` (public tunnel)

2. **ngrok must stay running** for webhooks to work

3. **Free ngrok URLs expire** when you close ngrok - you'll need to update Meta config each time

4. **For production:** Use a proper hosting service (Heroku, Railway, AWS, etc.) instead of ngrok

---

## 🎉 Next Steps

After webhook is verified:
1. ✅ Test receiving messages
2. ✅ Create and approve message templates
3. ✅ Test sending messages
4. ✅ Process your first lead batch

See `QUICK_START.md` for the complete workflow!
