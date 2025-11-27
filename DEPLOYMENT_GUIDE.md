# 🚀 Deployment Guide: WhatsApp Lead Manager

Currently, your bot runs on your computer. If you turn off your computer, the bot stops.
To keep it running **24/7**, you need to deploy it to a cloud server.

We recommend **Railway** or **Render** because they are easy, support Node.js, and provide HTTPS URLs automatically.

---

## 📋 Prerequisites

1.  **GitHub Account:** You need to push your code to GitHub.
2.  **Cloud Account:** Sign up for [Railway](https://railway.app/) or [Render](https://render.com/).

---

## 📦 Step 1: Push Code to GitHub

1.  Initialize Git (if not done):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a new repository on GitHub.
3.  Link and push:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git push -u origin master
    ```

---

## ☁️ Step 2: Deploy to Railway (Recommended)

1.  **Login to Railway:** Go to [railway.app](https://railway.app/) and login with GitHub.
2.  **New Project:** Click **New Project** → **Deploy from GitHub repo**.
3.  **Select Repo:** Choose the repository you just created.
4.  **Add Variables:**
    *   Click on your project card.
    *   Go to the **Variables** tab.
    *   Add all variables from your `.env` file:
        *   `PHONE_NUMBER_ID`
        *   `ACCESS_TOKEN` (Use the Permanent one!)
        *   `WEBHOOK_VERIFY_TOKEN`
        *   `TEMPLATE_GREETING_1`, etc.
        *   `BUSINESS_NAME`
        *   **Do NOT add `PORT`** (Railway handles this automatically).

5.  **Deploy:** Railway will automatically build and deploy your app.
6.  **Get URL:** Go to **Settings** → **Domains** to see your public URL (e.g., `https://web-production-1234.up.railway.app`).

---

## ☁️ Step 3: Deploy to Render (Alternative)

1.  **Login:** Go to [render.com](https://render.com/).
2.  **New Web Service:** Click **New +** → **Web Service**.
3.  **Connect GitHub:** Select your repository.
4.  **Settings:**
    *   **Runtime:** Node
    *   **Build Command:** `npm install`
    *   **Start Command:** `npm start`
5.  **Environment Variables:**
    *   Scroll down to "Environment Variables".
    *   Add all your `.env` keys and values here.
6.  **Deploy:** Click **Create Web Service**.

---

## 🔗 Step 4: Update Meta Webhook

Once deployed, you will have a new **Public URL** (e.g., `https://your-app.railway.app`).

1.  Go to [Meta Developer Console](https://developers.facebook.com/apps).
2.  **WhatsApp** → **Configuration**.
3.  **Edit Webhook:**
    *   **Callback URL:** `https://YOUR-NEW-CLOUD-URL.app/webhook`
    *   **Verify Token:** Same as before (from your variables).
4.  Click **Verify and Save**.

---

## ✅ Checklist for Production

*   [ ] **Permanent Token:** Ensure you are using the permanent System User token.
*   [ ] **HTTPS:** Cloud providers give you HTTPS automatically (required by Meta).
*   [ ] **Process Manager:** Your `package.json` uses `node src/index.js`, which is fine. For advanced usage, consider `pm2`.
*   [ ] **Logs:** Check your cloud dashboard (Railway/Render logs) to see incoming messages.

---

## ❓ Local vs. Cloud

| Feature | Local (ngrok) | Cloud (Railway/Render) |
|---------|---------------|------------------------|
| **Uptime** | Stops when PC sleeps | **24/7 Always On** |
| **URL** | Changes every restart | **Permanent** |
| **Cost** | Free | Free tier or ~$5/mo |
| **Best For** | Development & Testing | **Production Business Use** |
