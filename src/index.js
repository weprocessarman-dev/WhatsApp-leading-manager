import LeadManager from './lead-manager.js';
import { startWebhookServer } from './webhook.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Main application entry point
 */
async function main() {
    console.log('🚀 WhatsApp Lead Manager Starting...\n');

    // Validate environment variables
    if (!process.env.PHONE_NUMBER_ID || !process.env.ACCESS_TOKEN) {
        console.error('❌ Missing required environment variables!');
        console.error('   Please copy .env.example to .env and fill in your credentials.');
        process.exit(1);
    }

    // Start webhook server to receive messages
    startWebhookServer();

    // Example: Process leads from your CRM/database
    // This is where you'd integrate with your lead source

    // Uncomment and modify this section when you're ready to process leads
    /*
    const leadManager = new LeadManager();
    
    // Example leads (replace with your actual lead source)
    const exampleLeads = [
      {
        phone: '1234567890', // Include country code, no +
        name: 'John Doe',
        source: 'Facebook Ad - Summer Campaign',
        inquiry: 'Product pricing'
      },
      {
        phone: '0987654321',
        name: 'Jane Smith',
        source: 'Instagram Ad',
        inquiry: 'Service details'
      }
    ];
  
    // Process leads with proper delays
    await leadManager.processLeadBatch(exampleLeads);
    */

    console.log('\n✅ System ready!');
    console.log('   Webhook is listening for incoming messages');
    console.log('   Ready to process leads\n');
}

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n\n👋 Shutting down gracefully...');
    process.exit(0);
});

// Start the application
main().catch(error => {
    console.error('❌ Fatal error:', error);
    process.exit(1);
});
