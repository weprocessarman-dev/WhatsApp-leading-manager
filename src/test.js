import LeadManager from './lead-manager.js';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Test script to verify your setup and send test messages
 */
async function runTests() {
    console.log('🧪 WhatsApp Lead Manager - Test Suite\n');

    // Check environment variables
    console.log('1️⃣  Checking environment configuration...');
    const requiredVars = [
        'PHONE_NUMBER_ID',
        'ACCESS_TOKEN',
        'TEMPLATE_GREETING_1'
    ];

    let configValid = true;
    for (const varName of requiredVars) {
        if (!process.env[varName]) {
            console.error(`   ❌ Missing: ${varName}`);
            configValid = false;
        } else {
            console.log(`   ✅ ${varName}: ${process.env[varName].substring(0, 20)}...`);
        }
    }

    if (!configValid) {
        console.error('\n❌ Configuration incomplete. Please check your .env file.');
        process.exit(1);
    }

    console.log('\n2️⃣  Testing WhatsApp API connection...');

    const leadManager = new LeadManager();

    // Test with a single lead
    // ⚠️ IMPORTANT: Replace with your own test phone number!
    const testLead = {
        phone: 'YOUR_TEST_PHONE_NUMBER', // e.g., '1234567890' (country code + number, no +)
        name: 'Test User',
        source: 'Test Script',
        inquiry: 'Testing WhatsApp integration'
    };

    if (testLead.phone === 'YOUR_TEST_PHONE_NUMBER') {
        console.error('\n❌ Please update the test phone number in src/test.js');
        console.error('   Set testLead.phone to your actual WhatsApp number');
        process.exit(1);
    }

    try {
        console.log(`\n3️⃣  Sending test message to ${testLead.phone}...`);
        await leadManager.sendInitialResponse(testLead);

        console.log('\n✅ Test completed successfully!');
        console.log('   Check your WhatsApp to verify the message was received.');
        console.log('\n📊 Next steps:');
        console.log('   1. Verify the message looks good');
        console.log('   2. Reply to the message to test the webhook');
        console.log('   3. Start processing real leads with npm start');
    } catch (error) {
        console.error('\n❌ Test failed:', error.message);
        console.error('\nCommon issues:');
        console.error('   - Invalid phone number format (should be country code + number, no +)');
        console.error('   - Template not approved yet (check Meta Business Suite)');
        console.error('   - Invalid access token (check Meta Developer Console)');
        console.error('   - Phone number not registered with WhatsApp Business API');
    }

    process.exit(0);
}

runTests();
