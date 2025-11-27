import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

/**
 * WhatsApp Cloud API Client
 * Handles all WhatsApp API interactions with proper error handling and rate limiting
 */
class WhatsAppClient {
    constructor() {
        this.phoneNumberId = process.env.PHONE_NUMBER_ID;
        this.accessToken = process.env.ACCESS_TOKEN;
        this.apiVersion = 'v18.0';
        this.baseUrl = `https://graph.facebook.com/${this.apiVersion}/${this.phoneNumberId}`;

        // Rate limiting
        this.lastMessageTime = 0;
        this.minDelay = parseInt(process.env.MIN_DELAY_SECONDS) * 1000 || 30000; // 30 seconds default
        this.maxDelay = parseInt(process.env.MAX_DELAY_SECONDS) * 1000 || 60000; // 60 seconds default
    }

    /**
     * Wait for rate limiting delay
     */
    async waitForRateLimit() {
        const now = Date.now();
        const timeSinceLastMessage = now - this.lastMessageTime;

        // Random delay between min and max to appear more human
        const randomDelay = Math.floor(Math.random() * (this.maxDelay - this.minDelay)) + this.minDelay;

        if (timeSinceLastMessage < randomDelay) {
            const waitTime = randomDelay - timeSinceLastMessage;
            console.log(`⏳ Rate limiting: waiting ${Math.round(waitTime / 1000)}s before next message...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }

        this.lastMessageTime = Date.now();
    }

    /**
     * Send a template message (for business-initiated messages)
     * @param {string} to - Recipient phone number (with country code, no +)
     * @param {string} templateName - Name of approved template
     * @param {string} languageCode - Language code (e.g., 'en', 'en_US')
     * @param {Array} components - Template components with parameters
     */
    async sendTemplate(to, templateName, languageCode = 'en', components = []) {
        await this.waitForRateLimit();

        const payload = {
            messaging_product: 'whatsapp',
            to: to,
            type: 'template',
            template: {
                name: templateName,
                language: {
                    code: languageCode
                },
                components: components
            }
        };

        try {
            const response = await axios.post(
                `${this.baseUrl}/messages`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${this.accessToken}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            console.log(`✅ Template message sent to ${to}:`, response.data);
            return response.data;
        } catch (error) {
            console.error(`❌ Error sending template to ${to}:`, error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Send a text message (only works within 24-hour window after user message)
     * @param {string} to - Recipient phone number
     * @param {string} text - Message text
     */
    async sendText(to, text) {
        await this.waitForRateLimit();

        const payload = {
            messaging_product: 'whatsapp',
            to: to,
            type: 'text',
            text: {
                body: text
            }
        };

        try {
            const response = await axios.post(
                `${this.baseUrl}/messages`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${this.accessToken}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            console.log(`✅ Text message sent to ${to}`);
            return response.data;
        } catch (error) {
            console.error(`❌ Error sending text to ${to}:`, error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Mark a message as read
     * @param {string} messageId - WhatsApp message ID
     */
    async markAsRead(messageId) {
        const payload = {
            messaging_product: 'whatsapp',
            status: 'read',
            message_id: messageId
        };

        try {
            await axios.post(
                `${this.baseUrl}/messages`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${this.accessToken}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            console.log(`✅ Message ${messageId} marked as read`);
        } catch (error) {
            console.error(`❌ Error marking message as read:`, error.response?.data || error.message);
        }
    }

    /**
     * Get media URL
     * @param {string} mediaId - WhatsApp media ID
     */
    async getMediaUrl(mediaId) {
        try {
            const response = await axios.get(
                `https://graph.facebook.com/${this.apiVersion}/${mediaId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${this.accessToken}`
                    }
                }
            );

            return response.data.url;
        } catch (error) {
            console.error(`❌ Error getting media URL:`, error.response?.data || error.message);
            throw error;
        }
    }
}

export default WhatsAppClient;
