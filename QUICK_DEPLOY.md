# Quick Deployment with Google OAuth

## 🚀 **Deploy NOW - 3 Steps**

### **Step 1: Get Google OAuth Client ID (5 minutes)**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project: "Workshop Registration"
3. Go to "APIs & Services" → "Credentials"
4. Click "Create Credentials" → "OAuth client ID"
5. Configure consent screen (if needed):
   - User Type: External
   - App name: Workshop Registration
   - Your email
   - Save
6. Create OAuth Client ID:
   - Type: **Web application**
   - Name: Workshop Web
   - **Authorized JavaScript origins:**
     - `https://workshop-landing-page-hawm.vercel.app` (your Vercel URL)
     - Add more URLs if needed
   - Click "Create"
7. **Copy the Client ID** (looks like: `123456-abc.apps.googleusercontent.com`)

### **Step 2: Update index.html**

Find this line (around line 180):
```html
data-client_id="YOUR_GOOGLE_CLIENT_ID"
```

Replace with your actual Client ID:
```html
data-client_id="123456-abc.apps.googleusercontent.com"
```

### **Step 3: Deploy to Vercel**

```bash
cd "/Users/velugotypaulprakash/Desktop/workshop landing page"
vercel --prod
```

Or drag-drop to Vercel dashboard.

---

## ✅ **That's It!**

Google Sign-In will work immediately on your Vercel URL.

---

## 🔧 **If You Want Lambda Backend:**

1. Deploy Lambda function (follow `AWS_LAMBDA_SETUP.md`)
2. Get Lambda URL
3. Update this line in index.html (around line 550):
   ```javascript
   const response = await fetch('/api/register', {
   ```
   To:
   ```javascript
   const response = await fetch('https://YOUR_LAMBDA_URL', {
   ```
4. Redeploy to Vercel

---

## 🎯 **Current Setup:**

- ✅ Google Sign-In enabled
- ✅ Email verification required
- ✅ Form hidden until sign-in
- ✅ Ready to deploy

**Just add your Google Client ID and deploy!** 🚀