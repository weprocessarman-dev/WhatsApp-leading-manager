import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

/**
 * Diagnostic tool to check your WhatsApp webhook setup
 */

console.log('🔍 WhatsApp Webhook Diagnostics\n');
console.log('='.repeat(50));

// Check 1: Environment Variables
console.log('\n📋 Step 1: Checking Environment Variables...\n');

const requiredVars = {
    'PHONE_NUMBER_ID': process.env.PHONE_NUMBER_ID,
    'ACCESS_TOKEN': process.env.ACCESS_TOKEN,
    'WEBHOOK_VERIFY_TOKEN': process.env.WEBHOOK_VERIFY_TOKEN,
    'PORT': process.env.PORT || '3000'
};

let hasErrors = false;

for (const [key, value] of Object.entries(requiredVars)) {
    if (!value || value.includes('your_') || value.includes('_here')) {
        console.log(`   ❌ ${key}: NOT SET or using placeholder`);
        hasErrors = true;
    } else {
        const displayValue = key === 'ACCESS_TOKEN' 
            ? `${value.substring(0, 10)}...` 
            : value;
        console.log(`   ✅ ${key}: ${displayValue}`);
    }
}

// Check 2: Server Connectivity
console.log('\n🌐 Step 2: Checking Server Connectivity...\n');

const port = process.env.PORT || 3000;
const localUrl = `http://localhost:${port}`;

try {
    const response = await axios.get(`${localUrl}/health`, { timeout: 5000 });
    console.log(`   ✅ Server is running on port ${port}`);
    console.log(`   ✅ Health check passed: ${JSON.stringify(response.data)}`);
} catch (error) {
    console.log(`   ❌ Cannot connect to server on port ${port}`);
    console.log(`   💡 Make sure you run 'npm start' in another terminal`);
    hasErrors = true;
}

// Check 3: Webhook Endpoint
console.log('\n🔗 Step 3: Checking Webhook Endpoint...\n');

try {
    const testToken = process.env.WEBHOOK_VERIFY_TOKEN;
    const testChallenge = 'test_challenge_12345';
    
    const response = await axios.get(`${localUrl}/webhook`, {
        params: {
            'hub.mode': 'subscribe',
            'hub.verify_token': testToken,
            'hub.challenge': testChallenge
        },
        timeout: 5000
    });
    
    if (response.data === testChallenge) {
        console.log('   ✅ Webhook verification endpoint working correctly');
        console.log(`   ✅ Verify token: ${testToken}`);
    } else {
        console.log('   ❌ Webhook returned wrong challenge');
        hasErrors = true;
    }
} catch (error) {
    console.log('   ❌ Webhook verification failed');
    console.log(`   Error: ${error.message}`);
    hasErrors = true;
}

// Check 4: WhatsApp API Connectivity
console.log('\n📱 Step 4: Checking WhatsApp API Access...\n');

try {
    const phoneNumberId = process.env.PHONE_NUMBER_ID;
    const accessToken = process.env.ACCESS_TOKEN;
    
    if (!phoneNumberId || !accessToken || 
        phoneNumberId.includes('your_') || accessToken.includes('your_')) {
        console.log('   ⚠️  Skipping API check - credentials not configured');
    } else {
        const response = await axios.get(
            `https://graph.facebook.com/v18.0/${phoneNumberId}`,
            {
                headers: { 'Authorization': `Bearer ${accessToken}` },
                timeout: 10000
            }
        );
        
        console.log('   ✅ WhatsApp API access working');
        console.log(`   ✅ Phone Number: ${response.data.display_phone_number || 'N/A'}`);
        console.log(`   ✅ Quality Rating: ${response.data.quality_rating || 'N/A'}`);
    }
} catch (error) {
    if (error.response) {
        console.log('   ❌ WhatsApp API error');
        console.log(`   Error: ${error.response.data.error?.message || error.message}`);
        console.log('   💡 Check your ACCESS_TOKEN and PHONE_NUMBER_ID in .env');
    } else {
        console.log('   ❌ Cannot connect to WhatsApp API');
        console.log(`   Error: ${error.message}`);
    }
    hasErrors = true;
}

// Summary
console.log('\n' + '='.repeat(50));
console.log('\n📊 Diagnostic Summary\n');

if (hasErrors) {
    console.log('❌ Issues found! Please fix the errors above.\n');
    console.log('📖 Common fixes:');
    console.log('   1. Copy .env.example to .env and fill in your credentials');
    console.log('   2. Make sure server is running: npm start');
    console.log('   3. Get credentials from Meta Developer Console');
    console.log('   4. See WEBHOOK_SETUP.md for detailed instructions\n');
} else {
    console.log('✅ All checks passed! Your setup looks good.\n');
    console.log('🎯 Next steps:');
    console.log('   1. Install ngrok: https://ngrok.com/download');
    console.log('   2. Run: ngrok http ' + port);
    console.log('   3. Configure webhook in Meta Developer Console');
    console.log('   4. Use the ngrok URL + /webhook as your callback URL');
    console.log('   5. Use your WEBHOOK_VERIFY_TOKEN for verification\n');
    console.log('📖 See WEBHOOK_SETUP.md for detailed instructions\n');
}

console.log('='.repeat(50) + '\n');

process.exit(hasErrors ? 1 : 0);
