# 🚀 Quick Fix: Webhook Verification Failed

## The Problem
You're seeing: **❌ Webhook verification failed**

This happens because Meta cannot reach your local server to verify the webhook.

---

## The Solution (3 Steps)

### ✅ Step 1: Make Sure Your Server is Running

Your server is already running! You should see this in your terminal:
```
🚀 Webhook server running on port 3000
📍 Webhook URL: http://localhost:3000/webhook
```

**Test it locally:**
```bash
# Open a new terminal and run:
curl http://localhost:3000/health
```

You should get: `{"status":"ok","timestamp":"..."}`

---

### ✅ Step 2: Expose Your Server to the Internet

**Why?** Meta needs a public URL to verify your webhook. Your `localhost` is not accessible from the internet.

**Solution:** Use ngrok (it's free!)

#### Install ngrok:
1. Go to https://ngrok.com/download
2. Download for Windows
3. Extract the .exe file
4. (Optional) Add to PATH or just run from the folder

#### Run ngrok:
```bash
# Open a NEW terminal window
# Navigate to where ngrok.exe is located, or if in PATH:
ngrok http 3000
```

You'll see something like:
```
Session Status                online
Forwarding                    https://1234-abc-def.ngrok-free.app -> http://localhost:3000
```

**COPY THE HTTPS URL!** Example: `https://1234-abc-def.ngrok-free.app`

---

### ✅ Step 3: Configure Webhook in Meta

1. **Go to Meta Developer Console:**
   - https://developers.facebook.com/apps
   - Select your WhatsApp app
   - Click **WhatsApp** → **Configuration**

2. **Edit Webhook:**
   - Click **Edit** in the Webhook section

3. **Enter these values:**

   **Callback URL:**
   ```
   https://YOUR-NGROK-URL.ngrok-free.app/webhook
   ```
   ⚠️ Replace `YOUR-NGROK-URL` with your actual ngrok URL
   ⚠️ Don't forget `/webhook` at the end!

   **Verify Token:**
   ```
   Check your .env file for WEBHOOK_VERIFY_TOKEN
   ```
   
   To see your token, run:
   ```bash
   # In PowerShell:
   Get-Content .env | Select-String "WEBHOOK_VERIFY_TOKEN"
   ```

4. **Click "Verify and Save"**

   You should see:
   - ✅ In Meta: Green checkmark
   - ✅ In your terminal: `✅ Webhook verified`

5. **Subscribe to webhook fields:**
   - Scroll down to **Webhook fields**
   - Click **Manage**
   - Check ✅ **messages**
   - Click **Save**

---

## 🎯 Quick Checklist

Before clicking "Verify and Save" in Meta, make sure:

- [ ] Your server is running (`npm start`)
- [ ] ngrok is running (`ngrok http 3000`)
- [ ] You copied the HTTPS URL from ngrok (not HTTP!)
- [ ] Your webhook URL ends with `/webhook`
- [ ] Your verify token matches exactly what's in `.env`

---

## 🔧 Still Not Working?

### Run the diagnostic tool:
```bash
npm run diagnose
```

This will check:
- ✅ Environment variables are set
- ✅ Server is running
- ✅ Webhook endpoint works
- ✅ WhatsApp API access

### Common Issues:

**Issue 1: "Connection refused"**
- Make sure `npm start` is running in another terminal

**Issue 2: "Token mismatch"**
- The token in `.env` must EXACTLY match what you enter in Meta
- It's case-sensitive!

**Issue 3: "Invalid URL"**
- Must use HTTPS (ngrok provides this)
- Must end with `/webhook`
- Example: `https://abc123.ngrok-free.app/webhook` ✅
- NOT: `http://localhost:3000/webhook` ❌

**Issue 4: "ngrok URL changes every time"**
- This is normal on the free plan
- Each time you restart ngrok, update the URL in Meta
- Or upgrade to ngrok paid plan for a permanent URL

---

## 📝 Example Configuration

Here's what it should look like:

**Your .env file:**
```env
WEBHOOK_VERIFY_TOKEN=my_super_secret_token_12345
PORT=3000
```

**In Meta Developer Console:**
```
Callback URL: https://abc123.ngrok-free.app/webhook
Verify Token: my_super_secret_token_12345
```

**Both tokens must match exactly!**

---

## 🎉 Success!

Once verified, test it:

1. Send a WhatsApp message to your business number
2. Check your terminal - you should see:
   ```
   📨 Incoming message from [Name] ([Phone])
      Message: [Your message]
   ```

---

## 📚 Need More Help?

- **Detailed guide:** See `WEBHOOK_SETUP.md`
- **Troubleshooting:** See `TROUBLESHOOTING.md`
- **Quick start:** See `QUICK_START.md`

---

**Remember:** Keep both terminals running!
- Terminal 1: `npm start` (your server)
- Terminal 2: `ngrok http 3000` (public tunnel)
