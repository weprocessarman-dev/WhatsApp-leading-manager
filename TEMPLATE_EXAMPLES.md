# WhatsApp Message Template Examples

This document contains ready-to-use message template examples that you can submit for approval in Meta Business Suite.

## 📋 How to Create Templates

1. Go to [Meta Business Suite](https://business.facebook.com/)
2. Navigate to **WhatsApp Manager** → **Message Templates**
3. Click **"Create Template"**
4. Copy the content from the examples below
5. Submit for approval (usually takes 24-48 hours)

---

## ✅ Template 1: General Lead Greeting

**Template Name:** `lead_greeting_v1`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Hi {{1}}! 👋

Thank you for your interest in [YOUR BUSINESS NAME].

How may I assist you today?

Our team is here to help you with:
✅ Product information
✅ Pricing details
✅ Custom solutions

Reply with your question, and we'll get back to you shortly!
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** First contact with new leads

---

## ✅ Template 2: Time-Based Greeting (Morning)

**Template Name:** `lead_greeting_morning`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Good morning {{1}}! ☀️

Thanks for reaching out to [YOUR BUSINESS NAME].

What can we help you with today?

Feel free to ask about our products, services, or any questions you have!
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** Leads that come in during morning hours

---

## ✅ Template 3: Time-Based Greeting (Afternoon)

**Template Name:** `lead_greeting_afternoon`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Good afternoon {{1}}! 🌤️

Thank you for your interest in [YOUR BUSINESS NAME].

How can we assist you today?

We're here to answer any questions about our products and services!
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** Leads that come in during afternoon hours

---

## ✅ Template 4: Time-Based Greeting (Evening)

**Template Name:** `lead_greeting_evening`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Good evening {{1}}! 🌙

Thanks for contacting [YOUR BUSINESS NAME].

What can we help you with?

Our team will respond to your inquiry as soon as possible!
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** Leads that come in during evening hours

---

## ✅ Template 5: Acknowledgment with Context

**Template Name:** `lead_acknowledgment`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Hello {{1}}! 

We received your inquiry about {{2}}.

A team member will respond within the next few hours.

In the meantime, you can check out: {{3}}

Thank you for your patience! 🙏
```

**Variables:**
- `{{1}}` = Lead's first name
- `{{2}}` = What they inquired about
- `{{3}}` = Relevant link (your website, product page, etc.)

**When to use:** When you have context about what the lead is interested in

---

## ✅ Template 6: Quick Response

**Template Name:** `lead_quick_response`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Hi {{1}}! 

Thank you for contacting [YOUR BUSINESS NAME]! 

We're excited to help you. What would you like to know?

💬 Reply anytime, and we'll get back to you quickly!
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** Fast response for high-priority leads

---

## ✅ Template 7: Welcome with Options

**Template Name:** `lead_welcome_options`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Welcome {{1}}! 👋

Thanks for reaching out to [YOUR BUSINESS NAME].

How can we help you today?

1️⃣ Product Information
2️⃣ Pricing & Packages
3️⃣ Schedule a Demo
4️⃣ Other Questions

Just reply with what you're interested in!
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** When you want to guide the conversation

---

## ✅ Template 8: Source-Specific (Facebook Ad)

**Template Name:** `lead_from_facebook_ad`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Hi {{1}}! 

Thanks for clicking on our Facebook ad about {{2}}!

We'd love to help you learn more.

What questions do you have?
```

**Variables:**
- `{{1}}` = Lead's first name
- `{{2}}` = Ad topic/product

**When to use:** Leads from Facebook Ads

---

## ✅ Template 9: Source-Specific (Instagram Ad)

**Template Name:** `lead_from_instagram_ad`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Hey {{1}}! 👋

Saw you're interested in our {{2}} from Instagram!

How can we help you today?

Feel free to ask anything! 💬
```

**Variables:**
- `{{1}}` = Lead's first name
- `{{2}}` = Product/service

**When to use:** Leads from Instagram Ads

---

## ✅ Template 10: Follow-Up (After 4 Hours)

**Template Name:** `lead_followup_4h`  
**Category:** `UTILITY`  
**Language:** `English`

**Message:**
```
Hi {{1}},

Just following up on your inquiry from earlier today.

We're here to answer any questions you have about [YOUR BUSINESS NAME].

Is there anything specific you'd like to know?
```

**Variables:**
- `{{1}}` = Lead's first name

**When to use:** Follow-up if lead hasn't responded after 4 hours

---

## 🎨 Customization Tips

### Personalization Variables
- Always use `{{1}}` for the lead's name
- Add more variables for context: `{{2}}`, `{{3}}`, etc.
- Variables make messages feel personal, not automated

### Emojis
- ✅ Use sparingly for visual appeal
- ✅ Keep it professional
- ❌ Don't overdo it (looks spammy)

### Tone
- Friendly but professional
- Clear and concise
- Action-oriented (encourage response)

### Length
- Keep it short (under 1000 characters)
- Get to the point quickly
- Mobile-friendly (most users on phone)

---

## 📊 Template Rotation Strategy

Use these templates in rotation to avoid sending identical messages:

```javascript
// Example rotation for morning leads
const morningTemplates = [
  'lead_greeting_morning',
  'lead_greeting_v1',
  'lead_welcome_options'
];

// Example rotation for afternoon leads
const afternoonTemplates = [
  'lead_greeting_afternoon',
  'lead_quick_response',
  'lead_greeting_v1'
];
```

---

## ⚠️ Important Notes

### Template Categories

- **UTILITY**: For account updates, transactions, alerts (use this for lead responses)
- **MARKETING**: For promotions, offers (requires opt-in, not recommended for initial contact)
- **AUTHENTICATION**: For OTP, verification codes

**For lead responses, always use UTILITY category.**

### Approval Process

- Templates usually take 24-48 hours to approve
- WhatsApp reviews for policy compliance
- Rejected templates can be edited and resubmitted
- Keep templates professional and non-promotional

### Common Rejection Reasons

- ❌ Promotional content in UTILITY templates
- ❌ Misleading or deceptive content
- ❌ Poor grammar or formatting
- ❌ Violates WhatsApp Business Policy

---

## 🚀 Quick Start

1. **Choose 3-4 templates** from the examples above
2. **Customize** with your business name and details
3. **Create** in Meta Business Suite
4. **Wait for approval** (24-48 hours)
5. **Add template names** to your `.env` file
6. **Start using** in your lead manager!

---

## 📚 Resources

- [WhatsApp Template Guidelines](https://developers.facebook.com/docs/whatsapp/message-templates/guidelines)
- [Template Best Practices](https://www.facebook.com/business/help/2055875911147364)
- [WhatsApp Business Policy](https://www.whatsapp.com/legal/business-policy)

---

**Pro Tip:** Start with 3 simple templates, test them, then add more variations as you scale!
