import express from 'express';
import WhatsAppClient from './whatsapp-client.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const whatsapp = new WhatsAppClient();

/**
 * Webhook verification endpoint
 * Meta will call this to verify your webhook
 */
app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === process.env.WEBHOOK_VERIFY_TOKEN) {
        console.log('✅ Webhook verified');
        res.status(200).send(challenge);
    } else {
        console.log('❌ Webhook verification failed');
        res.sendStatus(403);
    }
});

/**
 * Webhook endpoint to receive messages
 * This is called when someone sends a message to your WhatsApp number
 */
app.post('/webhook', async (req, res) => {
    // Acknowledge receipt immediately
    res.sendStatus(200);

    try {
        const body = req.body;

        // Check if this is a WhatsApp message
        if (body.object !== 'whatsapp_business_account') {
            return;
        }

        // Process each entry
        for (const entry of body.entry) {
            for (const change of entry.changes) {
                if (change.field !== 'messages') continue;

                const value = change.value;

                // Check if there are messages
                if (!value.messages) continue;

                for (const message of value.messages) {
                    await handleIncomingMessage(message, value.contacts?.[0]);
                }

                // Check for message status updates
                if (value.statuses) {
                    for (const status of value.statuses) {
                        handleMessageStatus(status);
                    }
                }
            }
        }
    } catch (error) {
        console.error('❌ Error processing webhook:', error);
    }
});

/**
 * Handle incoming messages
 */
async function handleIncomingMessage(message, contact) {
    const from = message.from;
    const messageId = message.id;
    const contactName = contact?.profile?.name || 'Unknown';

    console.log(`\n📨 Incoming message from ${contactName} (${from})`);

    // Mark as read
    await whatsapp.markAsRead(messageId);

    // Handle different message types
    if (message.type === 'text') {
        const text = message.text.body;
        console.log(`   Message: ${text}`);

        // TODO: Implement your business logic here
        // Examples:
        // - Check if this is a new conversation
        // - Route to appropriate sales team member
        // - Send automated response if outside business hours
        // - Store in database for follow-up

        // Example: Auto-response for common queries
        await handleTextMessage(from, text, contactName);
    } else if (message.type === 'image') {
        console.log(`   Image received: ${message.image.id}`);
        // Handle image
    } else if (message.type === 'document') {
        console.log(`   Document received: ${message.document.id}`);
        // Handle document
    }
}

/**
 * Handle text messages with basic keyword detection
 */
async function handleTextMessage(from, text, name) {
    const lowerText = text.toLowerCase();

    // Check for opt-out keywords
    if (lowerText.includes('stop') || lowerText.includes('unsubscribe')) {
        console.log(`⚠️  ${name} wants to opt out`);
        // TODO: Add to opt-out list in your database
        await whatsapp.sendText(
            from,
            "We understand. You've been removed from our messaging list. Thank you!"
        );
        return;
    }

    // Check for common keywords
    if (lowerText.includes('price') || lowerText.includes('cost')) {
        console.log(`💰 ${name} asking about pricing`);
        // TODO: Send pricing information or notify sales team
    } else if (lowerText.includes('help') || lowerText.includes('support')) {
        console.log(`🆘 ${name} needs help`);
        // TODO: Route to support team
    }

    // Log this for your sales team to follow up
    console.log(`📝 Message logged for sales team follow-up`);
    // TODO: Store in database or send notification to sales team
}

/**
 * Handle message status updates
 */
function handleMessageStatus(status) {
    const messageId = status.id;
    const statusType = status.status;

    console.log(`📊 Message ${messageId} status: ${statusType}`);

    // Status types: sent, delivered, read, failed
    if (statusType === 'failed') {
        console.error(`❌ Message failed:`, status.errors);
        // TODO: Handle failed messages (retry, notify admin, etc.)
    }
}

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Start the webhook server
 */
export function startWebhookServer(port = process.env.PORT || 3000) {
    app.listen(port, () => {
        console.log(`\n🚀 Webhook server running on port ${port}`);
        console.log(`📍 Webhook URL: http://localhost:${port}/webhook`);
        console.log(`\n⚠️  Remember to:`);
        console.log(`   1. Use a public URL (ngrok, etc.) for Meta webhook`);
        console.log(`   2. Configure webhook in Meta App Dashboard`);
        console.log(`   3. Subscribe to 'messages' webhook field\n`);
    });

    return app;
}

export default app;
