# 🔧 Troubleshooting Guide

Common issues and their solutions when setting up WhatsApp Cloud API.

---

## 🚨 Account & Setup Issues

### Issue: "My WhatsApp Business account is still blocked"

**Solution:**
1. Wait the full 24 hours (sometimes takes up to 48 hours)
2. Don't try to send messages during the block period
3. Once unblocked, immediately switch to this compliant system
4. Never use the WhatsApp Business app for bulk messages again

---

### Issue: "Blue tick verification was cancelled and refunded"

**Solution:**
1. This is normal after a block - Meta cancelled it as a penalty
2. Wait until your account is fully unblocked
3. Ensure you're using the Cloud API system (this project)
4. Let it run successfully for 1-2 weeks
5. Then reapply for blue tick verification
6. In the application, explain you've implemented compliant messaging

---

### Issue: "They keep cancelling my blue tick subscription"

**Solution:**
1. **Stop using WhatsApp Business app for bulk messages immediately**
2. Switch to Cloud API (this system) completely
3. Wait 2-4 weeks with clean messaging history
4. Monitor quality rating - must be GREEN
5. Then reapply with explanation of new compliant system

---

## 📱 Phone Number Issues

### Issue: "Invalid phone number format"

**Correct format:**
```javascript
// ✅ CORRECT
phone: '1234567890'        // Country code + number, no symbols
phone: '14155551234'       // US number
phone: '447911123456'      // UK number
phone: '919876543210'      // India number

// ❌ WRONG
phone: '+1 234-567-890'    // Has + and dashes
phone: '(123) 456-7890'    // Has parentheses
phone: '1-234-567-890'     // Has dashes
```

**How to fix:**
1. Remove all spaces, dashes, parentheses
2. Remove the + sign
3. Include country code
4. Should be numbers only

---

### Issue: "Phone number not registered with WhatsApp Business API"

**Solution:**
1. Go to Meta Developer Console
2. Your App → WhatsApp → Getting Started
3. Verify the phone number is listed
4. If not, add it through WhatsApp → Phone Numbers
5. Complete the verification process

---

## 🔑 API & Authentication Issues

### Issue: "Invalid access token"

**Solution:**
1. Check if token is expired (temporary tokens expire in 24 hours)
2. Generate a permanent token:
   - Meta Business Settings → System Users
   - Create system user
   - Generate token with `whatsapp_business_messaging` permission
   - Copy and save this token (you won't see it again!)
3. Update `.env` file with new token

---

### Issue: "Phone Number ID not found"

**Solution:**
1. Go to Meta Developer Console
2. Your App → WhatsApp → API Setup
3. Copy the "Phone number ID" (NOT the phone number itself)
4. Should be a long number like `123456789012345`
5. Update `PHONE_NUMBER_ID` in `.env`

---

## 📝 Template Issues

### Issue: "Template not found"

**Causes & Solutions:**

**1. Template not approved yet**
- Check Meta Business Suite → WhatsApp Manager → Message Templates
- Status should be "Approved" (green)
- If "Pending", wait for approval (24-48 hours)
- If "Rejected", read rejection reason and fix

**2. Template name mismatch**
- Template name in `.env` must EXACTLY match Meta
- Case-sensitive: `lead_greeting_v1` ≠ `Lead_Greeting_V1`
- No spaces or special characters

**3. Wrong language code**
- If template is in English, use `'en'` or `'en_US'`
- Must match the language you selected when creating template

---

### Issue: "Template rejected by WhatsApp"

**Common rejection reasons:**

**1. Promotional content in UTILITY template**
```
❌ WRONG (promotional):
"Get 50% OFF today! Limited time offer!"

✅ CORRECT (utility):
"Hi {{1}}! How may I assist you today?"
```

**2. Poor formatting**
- Check for typos and grammar
- Use proper punctuation
- Professional tone

**3. Misleading content**
- Don't promise things you can't deliver
- Be clear about who you are
- Don't impersonate others

**Solution:**
1. Read WhatsApp's rejection message carefully
2. Edit the template to fix the issue
3. Resubmit for approval
4. Use UTILITY category for lead responses

---

### Issue: "Template variables not working"

**Correct usage:**
```javascript
// Template in Meta: "Hi {{1}}! Welcome to {{2}}."

// ✅ CORRECT code:
components: [
  {
    type: 'body',
    parameters: [
      { type: 'text', text: 'John' },      // {{1}}
      { type: 'text', text: 'Our Store' }  // {{2}}
    ]
  }
]

// ❌ WRONG - parameters in wrong order
parameters: [
  { type: 'text', text: 'Our Store' },  // This goes to {{1}}
  { type: 'text', text: 'John' }        // This goes to {{2}}
]
```

---

## 🌐 Webhook Issues

### Issue: "Webhook verification failed"

**Solution:**
1. Check `WEBHOOK_VERIFY_TOKEN` in `.env` matches what you entered in Meta
2. Ensure webhook URL is publicly accessible
3. Server must be running when Meta tries to verify
4. URL format: `https://yourdomain.com/webhook` (must be HTTPS for production)

---

### Issue: "Not receiving webhook messages"

**Checklist:**
- [ ] Webhook URL is public (not localhost)
- [ ] Server is running (`npm start`)
- [ ] Webhook verified successfully in Meta
- [ ] Subscribed to `messages` field in Meta
- [ ] Firewall allows incoming connections
- [ ] Using HTTPS (required for production)

**For testing with ngrok:**
```bash
# Terminal 1: Start your app
npm start

# Terminal 2: Start ngrok
ngrok http 3000

# Use the ngrok URL in Meta webhook settings
# Example: https://abc123.ngrok.io/webhook
```

---

### Issue: "Webhook receives messages but can't respond"

**Solution:**
1. Check access token is valid
2. Verify phone number ID is correct
3. Check if you're within 24-hour response window
4. If outside 24-hour window, must use template message
5. Check console logs for error messages

---

## 💬 Messaging Issues

### Issue: "Messages failing to send"

**Check these:**

**1. Rate limiting**
- Are you sending too fast? (< 30 seconds apart)
- Solution: Increase `MIN_DELAY_SECONDS` in `.env`

**2. Quality rating**
- Check WhatsApp Manager → Insights
- If YELLOW or RED, reduce volume immediately
- Improve message personalization

**3. Recipient issues**
- Phone number must have WhatsApp installed
- Number must not have blocked your business
- Number must be valid and active

**4. Template issues**
- Using approved template?
- Template name correct?
- Variables filled correctly?

---

### Issue: "Messages marked as 'failed' in status"

**Common causes:**

**1. Invalid recipient**
```json
{
  "error": {
    "code": 131026,
    "message": "Recipient phone number not valid"
  }
}
```
Solution: Check phone number format

**2. Template not found**
```json
{
  "error": {
    "code": 132000,
    "message": "Template does not exist"
  }
}
```
Solution: Verify template name and approval status

**3. Rate limit exceeded**
```json
{
  "error": {
    "code": 130429,
    "message": "Rate limit hit"
  }
}
```
Solution: Slow down, increase delays

---

## 🔒 Permission Issues

### Issue: "Permission denied" or "Access token error"

**Solution:**
1. Regenerate access token with correct permissions:
   - `whatsapp_business_messaging`
   - `whatsapp_business_management`
2. Ensure system user has access to WhatsApp Business Account
3. Check token hasn't expired

---

## 📊 Quality Rating Issues

### Issue: "Quality rating is YELLOW or RED"

**Immediate actions:**
1. **Stop sending messages immediately**
2. Review recent messages - are they too similar?
3. Check if users are blocking you
4. Verify you're using templates correctly
5. Increase delays between messages
6. Add more personalization

**Long-term fixes:**
1. Use 4-5 different template variations
2. Increase delays to 45-60 seconds
3. Only message engaged leads
4. Respond quickly when leads reply
5. Monitor feedback and adjust

**Recovery:**
- YELLOW → GREEN: Usually 7-14 days of good behavior
- RED → YELLOW: Can take 30+ days
- During recovery, send fewer messages with higher quality

---

## 🔄 Installation Issues

### Issue: "npm install fails"

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

### Issue: "Module not found" errors

**Solution:**
1. Ensure you're in the correct directory
2. Check `package.json` exists
3. Run `npm install` again
4. Verify Node.js version (need v18+)

---

## 🧪 Testing Issues

### Issue: "Test script fails"

**Checklist:**
- [ ] `.env` file exists (copy from `.env.example`)
- [ ] All required variables filled in `.env`
- [ ] Templates created and approved in Meta
- [ ] Access token is valid
- [ ] Phone number ID is correct
- [ ] Test phone number is in correct format

---

## 📞 Getting Help

### If you're still stuck:

**1. Check Meta's documentation**
- [WhatsApp Cloud API Docs](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [Error Codes Reference](https://developers.facebook.com/docs/whatsapp/cloud-api/support/error-codes)

**2. Check Meta Business Help Center**
- [WhatsApp Business Help](https://www.facebook.com/business/help)

**3. Review your logs**
- Check console output for error messages
- Look for specific error codes
- Search error codes in Meta's documentation

**4. Common error codes**
- `130429` - Rate limit exceeded
- `131026` - Invalid phone number
- `132000` - Template not found
- `131047` - Re-engagement message required (use template)
- `131031` - Account is blocked

---

## ✅ Prevention Checklist

Avoid issues by following this checklist:

- [ ] Use approved templates only
- [ ] Add 30-60 second delays
- [ ] Rotate between 3+ templates
- [ ] Personalize with names
- [ ] Monitor quality rating weekly
- [ ] Respond to messages within 24 hours
- [ ] Handle opt-outs immediately
- [ ] Keep access tokens secure
- [ ] Test with small batches first
- [ ] Review Meta's policies regularly

---

**Remember:** Most issues are caused by:
1. Not using approved templates
2. Sending messages too quickly
3. Invalid phone number format
4. Expired or wrong access token

Double-check these first! 🔍
