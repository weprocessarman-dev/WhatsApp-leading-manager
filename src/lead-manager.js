import WhatsAppClient from './whatsapp-client.js';
import dotenv from 'dotenv';
dotenv.config();
/**
 * Lead Manager - Handles lead responses with template rotation and personalization
 */
class LeadManager {
    constructor() {
        this.whatsapp = new WhatsAppClient();
        this.templates = [
            process.env.TEMPLATE_GREETING_1,
            process.env.TEMPLATE_GREETING_2,
            process.env.TEMPLATE_ACKNOWLEDGMENT
        ].filter(Boolean); // Remove undefined templates
        this.currentTemplateIndex = 0;
        this.businessName = process.env.BUSINESS_NAME || 'Our Business';
        this.businessWebsite = process.env.BUSINESS_WEBSITE || '';
    }
    /**
     * Get next template in rotation to avoid sending identical messages
     */
    getNextTemplate() {
        const template = this.templates[this.currentTemplateIndex];
        this.currentTemplateIndex = (this.currentTemplateIndex + 1) % this.templates.length;
        return template;
    }
    /**
     * Get greeting based on time of day
     */
    getTimeBasedGreeting() {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    }
    /**
     * Send initial response to a new lead
     * @param {Object} lead - Lead information
     * @param {string} lead.phone - Phone number (with country code)
     * @param {string} lead.name - Lead name
     * @param {string} lead.source - Lead source (e.g., 'Facebook Ad', 'Instagram')
     * @param {string} lead.inquiry - What they're interested in
     */
    async sendInitialResponse(lead) {
        const { phone, name, source, inquiry } = lead;
        console.log(`\n📞 Processing lead: ${name} (${phone})`);
        console.log(`   Source: ${source}`);
        console.log(`   Inquiry: ${inquiry || 'General inquiry'}`);
        try {
            // Use template with personalization
            const templateName = this.getNextTemplate();
            // Build components based on template
            let components = [];
            // hello_world template does not accept parameters
            if (templateName === 'hello_world') {
                components = [];
            } else {
                components = [
                    {
                        type: 'body',
                        parameters: [
                            {
                                type: 'text',
                                text: name || 'there'
                            }
                        ]
                    }
                ];
                // If using acknowledgment template, add more parameters
                if (templateName === process.env.TEMPLATE_ACKNOWLEDGMENT && inquiry) {
                    components[0].parameters.push(
                        {
                            type: 'text',
                            text: inquiry
                        },
                        {
                            type: 'text',
                            text: this.businessWebsite
                        }
                    );
                }
            }
            const result = await this.whatsapp.sendTemplate(
                phone,
                templateName,
                'en',
                components
            );
            console.log(`✅ Successfully sent initial response to ${name}`);
            // Log for your records
            this.logLeadInteraction(lead, 'initial_response', templateName);
            return result;
        } catch (error) {
            console.error(`❌ Failed to send initial response to ${name}:`, error.message);
            // Log failure
            this.logLeadInteraction(lead, 'failed', error.message);
            throw error;
        }
    }
    /**
     * Process multiple leads with proper delays
     * @param {Array} leads - Array of lead objects
     */
    async processLeadBatch(leads) {
        console.log(`\n🚀 Processing ${leads.length} leads...`);
        console.log(`⏱️  Estimated time: ${Math.round(leads.length * 45 / 60)} minutes\n`);
        const results = {
            success: [],
            failed: []
        };
        for (const lead of leads) {
            try {
                await this.sendInitialResponse(lead);
                results.success.push(lead);
            } catch (error) {
                results.failed.push({ lead, error: error.message });
            }
        }
        console.log(`\n📊 Batch Processing Complete:`);
        console.log(`   ✅ Successful: ${results.success.length}`);
        console.log(`   ❌ Failed: ${results.failed.length}`);
        if (results.failed.length > 0) {
            console.log(`\n❌ Failed leads:`);
            results.failed.forEach(({ lead, error }) => {
                console.log(`   - ${lead.name} (${lead.phone}): ${error}`);
            });
        }
        return results;
    }
    /**
     * Send follow-up message (within 24-hour window)
     * @param {string} phone - Phone number
     * @param {string} message - Follow-up message
     */
    async sendFollowUp(phone, message) {
        try {
            await this.whatsapp.sendText(phone, message);
            console.log(`✅ Follow-up sent to ${phone}`);
        } catch (error) {
            console.error(`❌ Failed to send follow-up to ${phone}:`, error.message);
            throw error;
        }
    }
    /**
     * Log lead interaction (implement your own logging/database)
     * @param {Object} lead - Lead information
     * @param {string} action - Action taken
     * @param {string} details - Additional details
     */
    logLeadInteraction(lead, action, details) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            lead: lead,
            action: action,
            details: details
        };
        // TODO: Implement your logging solution
        // Options: Database, File, External API, etc.
        console.log(`📝 Log:`, JSON.stringify(logEntry, null, 2));
    }
}
export default LeadManager;