import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
    console.log('🚀 WhatsApp Lead Manager - Setup Wizard\n');
    console.log('This wizard will help you configure your WhatsApp Cloud API integration.\n');
    console.log('You\'ll need the following from Meta Developer Console:');
    console.log('  1. Phone Number ID');
    console.log('  2. Access Token');
    console.log('  3. Template names (created in Meta Business Suite)\n');

    const proceed = await question('Ready to proceed? (yes/no): ');
    if (proceed.toLowerCase() !== 'yes' && proceed.toLowerCase() !== 'y') {
        console.log('Setup cancelled.');
        rl.close();
        return;
    }

    console.log('\n📝 Let\'s gather your credentials...\n');

    const config = {
        PHONE_NUMBER_ID: await question('Phone Number ID: '),
        WABA_ID: await question('WhatsApp Business Account ID (optional): '),
        ACCESS_TOKEN: await question('Access Token: '),
        WEBHOOK_VERIFY_TOKEN: await question('Webhook Verify Token (create a random string): '),
        PORT: await question('Server Port (default 3000): ') || '3000',
        TEMPLATE_GREETING_1: await question('Template Name 1 (e.g., lead_greeting_v1): '),
        TEMPLATE_GREETING_2: await question('Template Name 2 (optional): '),
        TEMPLATE_ACKNOWLEDGMENT: await question('Template Name 3 (optional): '),
        MIN_DELAY_SECONDS: await question('Minimum delay between messages in seconds (default 30): ') || '30',
        MAX_DELAY_SECONDS: await question('Maximum delay between messages in seconds (default 60): ') || '60',
        BUSINESS_NAME: await question('Your Business Name: '),
        BUSINESS_WEBSITE: await question('Your Business Website: ')
    };

    // Create .env file
    const envContent = Object.entries(config)
        .map(([key, value]) => `${key}=${value}`)
        .join('\n');

    const envPath = path.join(__dirname, '..', '.env');
    fs.writeFileSync(envPath, envContent);

    console.log('\n✅ Configuration saved to .env file!');
    console.log('\n📋 Next steps:');
    console.log('  1. Install dependencies: npm install');
    console.log('  2. Create and approve message templates in Meta Business Suite');
    console.log('  3. Test your setup: npm test');
    console.log('  4. Start the application: npm start');
    console.log('\n📚 For detailed instructions, see:');
    console.log('  - README.md - Quick start guide');
    console.log('  - WHATSAPP_SETUP_GUIDE.md - Complete setup instructions');
    console.log('  - WORKFLOW_GUIDE.md - How to use the system\n');

    rl.close();
}

setup().catch(error => {
    console.error('❌ Setup failed:', error);
    rl.close();
    process.exit(1);
});
