# 🧠 How It Works: WhatsApp Lead Manager

Now that your system is running, here is a complete breakdown of how it works.

## 🔄 The Two Main Flows

Your system handles two types of traffic: **Incoming Messages** (from customers) and **Outgoing Messages** (to leads).

### 1. Incoming Message Flow (What just happened)
When "Arman Bhatti" sent "Hello":

1.  **User Sends Message:** Arman sends "Hello" on WhatsApp.
2.  **Meta Cloud:** WhatsApp receives it and looks up your Webhook URL.
3.  **ngrok Tunnel:** Meta sends the data to your `ngrok` URL (e.g., `https://abc...ngrok-free.app`).
4.  **Local Server:** `ngrok` forwards it to your computer at `localhost:3000`.
5.  **Webhook Handler (`src/webhook.js`):**
    *   Receives the data.
    *   **Security Check:** Verifies it's actually from WhatsApp.
    *   **Mark as Read:** Tells WhatsApp "we saw this" (blue ticks).
    *   **Logging:** Prints `📨 Incoming message...` to your terminal.
    *   **Logic:** Checks if the text matches keywords (like "stop", "price", "help").

### 2. Outgoing Lead Flow (How you get customers)
When you want to contact new leads (using `LeadManager`):

1.  **Lead List:** You provide a list of phone numbers and names.
2.  **Lead Manager (`src/lead-manager.js`):**
    *   **Template Rotation:** Picks a different greeting template for each person (to avoid spam detection).
    *   **Personalization:** Fills in `{{1}}` with their name.
3.  **WhatsApp Client (`src/whatsapp-client.js`):**
    *   **Rate Limiting:** Waits 30-60 seconds between messages (crucial for safety!).
    *   **API Call:** Sends the request to Meta using your **Permanent Access Token**.

---

## 🛡️ Safety Features (Why you won't get blocked)

This project is built with **Anti-Ban Protection**:

1.  **Rate Limiting:** It never sends messages too fast. It waits randomly between `MIN_DELAY` and `MAX_DELAY` (default 30-60s).
2.  **Template Rotation:** It doesn't send the exact same message 100 times. It rotates between different approved templates.
3.  **Health Checks:** It monitors your connection to ensure stability.

---

## 📂 Key Files Explained

| File | Purpose |
|------|---------|
| `src/index.js` | **The Brain.** Starts the server and manages the whole process. |
| `src/webhook.js` | **The Ears.** Listens for incoming messages and events. |
| `src/lead-manager.js` | **The Strategist.** Manages how and when to contact leads. |
| `src/whatsapp-client.js` | **The Messenger.** Handles the technical API calls to Meta. |
| `.env` | **The Vault.** Stores your secrets (Tokens, IDs). |

---

## 🚀 What To Do Next?

Now that it's working:

1.  **Customize Responses:** Edit `handleTextMessage` in `src/webhook.js` to add your own auto-replies.
2.  **Add Leads:** Uncomment the lead processing code in `src/index.js` and add your real leads.
3.  **Keep it Running:** Keep `npm start` and `ngrok` running to stay online.
