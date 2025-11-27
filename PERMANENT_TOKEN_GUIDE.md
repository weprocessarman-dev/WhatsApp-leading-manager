# 🔑 How to Get a Permanent Access Token

The error you are seeing (`Session has expired`) means you are using a temporary token. Follow these steps to get a permanent one that never expires.

## Step 1: Go to Business Settings
1. Open [Meta Business Settings](https://business.facebook.com/settings/)
2. Select your Business Account from the dropdown (top left)

## Step 2: Create a System User
1. In the left menu, go to **Users** → **System Users**
2. Click the **Add** button
3. **System User Name**: Enter `WhatsApp Bot` (or anything you like)
4. **System User Role**: Select **Admin**
5. Click **Create System User**

## Step 3: Add Assets (Important!)
1. Select the user you just created
2. Click **Add Assets**
3. Select **Apps** → Select your WhatsApp App
4. Toggle **Full Control** (Manage App) to ON
5. Click **Save Changes**

## Step 4: Generate the Token
1. Click **Generate New Token**
2. **Select App**: Choose your WhatsApp App
3. **Token Expiration**: Select **Never** (or "Permanent")
4. **Select Permissions** (Check these boxes):
   - ✅ `whatsapp_business_messaging`
   - ✅ `whatsapp_business_management`
5. Click **Generate Token**

## Step 5: Update Your Code
1. Copy the long token string (starts with `EAA...`)
2. Open your `.env` file
3. Replace the old token:
   ```env
   ACCESS_TOKEN=EAA...paste_your_new_token_here...
   ```
4. **Save the file**

## Step 6: Restart Server
1. Go to your terminal running `npm start`
2. Press `Ctrl+C` to stop it
3. Run `npm start` again

✅ **Done!** You will no longer get expiration errors.
