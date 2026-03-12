# Correct Deployment Order

## 🎯 **The Problem:**
Google OAuth doesn't work with `file://` (local files). You MUST deploy to a live URL first.

## ✅ **Correct Order:**

### **Phase 1: Deploy WITHOUT Google Sign-In (NOW)**

1. **Deploy to Vercel**
   ```bash
   cd "/Users/velugotypaulprakash/Desktop/workshop landing page"
   vercel --prod
   ```
   Or drag-drop to Vercel dashboard

2. **Deploy Lambda Function**
   - Follow `AWS_LAMBDA_SETUP.md`
   - Get Lambda URL

3. **Update Frontend with Lambda URL**
   - Replace `/api/register` with your Lambda URL
   - Redeploy to Vercel

4. **Test Registration** (without Google Sign-In)
   - Form should work
   - Data saves to Google Sheets
   - No CORS errors

### **Phase 2: Add Google Sign-In (AFTER Phase 1 works)**

1. **Get Your Vercel URL**
   - Example: `https://workshop-landing-page-hawm.vercel.app`

2. **Create Google OAuth Client ID**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create project
   - Enable Google Identity API
   - Create OAuth Client ID
   - **Add Authorized JavaScript origins:**
     - `https://workshop-landing-page-hawm.vercel.app` (your actual Vercel URL)

3. **Update index.html**
   - Replace `YOUR_GOOGLE_CLIENT_ID` with actual Client ID
   - Uncomment Google Sign-In code
   - Redeploy to Vercel

4. **Test Google Sign-In**
   - Should work now (because it's on https://)

---

## 🚀 **Current Status:**

I've temporarily disabled Google Sign-In so you can:
1. ✅ Deploy to Vercel
2. ✅ Set up Lambda
3. ✅ Test basic registration
4. ✅ Then add Google Sign-In

---

## 📋 **What I Changed:**

- Hidden Google Sign-In button (temporarily)
- Showed registration form by default
- Removed Google Sign-In requirement
- Form works without Google verification (for now)

---

## 🎯 **Next Steps:**

1. **Deploy to Vercel NOW**
2. **Set up Lambda**
3. **Test registration works**
4. **Then we'll add Google Sign-In**

This way you can test everything step by step!

---

## ⚠️ **Important:**

**Google OAuth ONLY works on:**
- ✅ `https://` URLs (Vercel, production)
- ✅ `http://localhost` (for local testing)
- ❌ `file://` (opening HTML file directly)

That's why you got the error!