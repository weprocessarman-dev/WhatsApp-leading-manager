# ✅ ngrok Successfully Installed!

## 🎯 Next Steps

### Step 1: Restart Your Terminal

**Important:** You need to restart PowerShell for ngrok to work.

**Option A: Open a new PowerShell window**
1. Open a **new** PowerShell window
2. Navigate to your project:
   ```powershell
   cd d:\WhatsappIntegrations\whatsapp-lead-manager
   ```

**Option B: Refresh your current terminal**
```powershell
# Reload the PATH environment variable
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```

---

### Step 2: Verify ngrok is Working

```powershell
ngrok version
```

You should see something like: `ngrok version 3.3.1`

---

### Step 3: Start ngrok

**Make sure your server is still running in another terminal!**

Then run:
```powershell
ngrok http 3000
```

You'll see output like this:
```
Session Status                online
Account                       [Your Account]
Version                       3.3.1
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://1234-abc-def.ngrok-free.app -> http://localhost:3000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

**COPY THIS URL:** `https://1234-abc-def.ngrok-free.app`
(Your URL will be different)

---

### Step 4: Configure Webhook in Meta

1. **Go to Meta Developer Console:**
   - https://developers.facebook.com/apps
   - Select your WhatsApp app
   - Click **WhatsApp** → **Configuration**

2. **Edit Webhook:**
   - Click **Edit** button

3. **Enter these values:**

   **Callback URL:**
   ```
   https://YOUR-NGROK-URL.ngrok-free.app/webhook
   ```
   ⚠️ Replace with your actual ngrok URL
   ⚠️ Must end with `/webhook`!

   **Verify Token:**
   ```powershell
   # To see your token, run:
   Get-Content .env | Select-String "WEBHOOK_VERIFY_TOKEN"
   ```
   Copy the value after `WEBHOOK_VERIFY_TOKEN=`

4. **Click "Verify and Save"**

   ✅ You should see a green checkmark!
   ✅ In your server terminal: `✅ Webhook verified`

5. **Subscribe to webhook fields:**
   - Scroll down to **Webhook fields**
   - Click **Manage**
   - Check ✅ **messages**
   - Click **Save**

---

## 🎉 Test Your Setup

1. **Send a WhatsApp message** to your business number from your personal phone

2. **Check your server terminal** - you should see:
   ```
   📨 Incoming message from [Your Name] ([Your Phone])
      Message: [Your message]
   ```

---

## 🔧 Troubleshooting

### ngrok command still not found?

**Try this:**
```powershell
# Full path to ngrok (usually installed here):
& "C:\Users\$env:USERNAME\AppData\Local\Microsoft\WinGet\Packages\ngrok.ngrok_Microsoft.Winget.Source_8wekyb3d8bbwe\ngrok.exe" http 3000
```

Or find where it was installed:
```powershell
where.exe ngrok
```

### Need to restart ngrok?

Press `Ctrl+C` to stop ngrok, then run `ngrok http 3000` again.

**Note:** Each time you restart ngrok (on free plan), you get a NEW URL, so you'll need to update it in Meta Developer Console.

---

## 📋 Quick Checklist

Before configuring in Meta, make sure:

- [ ] Server is running (`npm start` in one terminal)
- [ ] ngrok is running (`ngrok http 3000` in another terminal)
- [ ] You copied the HTTPS URL from ngrok (not HTTP!)
- [ ] Your webhook URL ends with `/webhook`
- [ ] Your verify token matches what's in `.env`

---

## 🚀 You're Almost There!

Once the webhook is verified, you'll be able to:
- ✅ Receive messages from customers
- ✅ Send compliant template messages
- ✅ Process leads automatically
- ✅ Avoid account blocks

**Good luck!** 🎯
