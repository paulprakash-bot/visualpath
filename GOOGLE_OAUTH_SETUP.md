# Google OAuth Setup Guide

## 🎯 **Complete Solution: Google Email Verification + No CORS**

This setup gives you:
- ✅ **Google Email Verification** (users must sign in with Google)
- ✅ **No CORS Issues** (backend handles all requests)
- ✅ **Verified Emails Only** (no fake registrations)
- ✅ **Professional UX** (smooth sign-in flow)

---

## 📋 **Step 1: Get Google OAuth Client ID**

### **1.1 Go to Google Cloud Console**
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account

### **1.2 Create a New Project** (or use existing)
1. Click the project dropdown at the top
2. Click "New Project"
3. Name it: "Workshop Registration"
4. Click "Create"

### **1.3 Enable Google Sign-In API**
1. Go to "APIs & Services" → "Library"
2. Search for "Google Identity"
3. Click "Google Identity Toolkit API"
4. Click "Enable"

### **1.4 Create OAuth Credentials**
1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. If prompted, configure OAuth consent screen:
   - User Type: **External**
   - App name: **Workshop Registration**
   - User support email: **your email**
   - Developer contact: **your email**
   - Click "Save and Continue"
   - Scopes: Skip (click "Save and Continue")
   - Test users: Skip (click "Save and Continue")
   - Click "Back to Dashboard"

4. Create OAuth Client ID:
   - Application type: **Web application**
   - Name: **Workshop Registration Web**
   - Authorized JavaScript origins:
     - `http://localhost:6000` (for testing)
     - `https://workshop-landing-page-hawm.vercel.app` (your Vercel URL)
   - Authorized redirect URIs: (leave empty for now)
   - Click "Create"

5. **Copy the Client ID** (looks like: `123456789-abc123def456.apps.googleusercontent.com`)

---

## 📋 **Step 2: Update Your Website**

### **2.1 Add Client ID to index.html**

Find this line in your `index.html`:
```html
data-client_id="YOUR_GOOGLE_CLIENT_ID"
```

Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID:
```html
data-client_id="123456789-abc123def456.apps.googleusercontent.com"
```

---

## 📋 **Step 3: Update Google Apps Script**

1. Go to [script.google.com](https://script.google.com)
2. Open your project
3. Replace ALL code with code from `backend-apps-script.js`
4. Save
5. Deploy → Manage deployments → Edit
6. Set access to **"Anyone"** (backend will handle verification)
7. New version → Deploy

---

## 📋 **Step 4: Deploy to Vercel**

### **Option A: Git Push** (Recommended)
```bash
cd "/Users/velugotypaulprakash/Desktop/workshop landing page"
git add .
git commit -m "Add Google OAuth email verification"
git push
```

### **Option B: Vercel CLI**
```bash
vercel --prod
```

### **Option C: Drag & Drop**
- Go to Vercel dashboard
- Drag and drop your project folder

---

## 📋 **Step 5: Test the Complete Flow**

1. Go to your Vercel URL
2. Click "Sign in with Google" button
3. Choose your Google account
4. See verified email confirmation
5. Fill out the registration form (email is pre-filled and locked)
6. Submit the form
7. Check Google Sheet - email should have ✅ Verified mark
8. Check your email for confirmation

---

## ✅ **What You Get**

### **User Experience:**
1. User clicks "Sign in with Google"
2. Google popup appears
3. User signs in
4. Email is verified ✅
5. Registration form appears with pre-filled email
6. User completes form
7. Submits successfully
8. Receives confirmation email

### **In Your Google Sheet:**
- Timestamp
- Full Name
- Email ✅ Verified
- Phone
- Company
- Workshop Date
- Experience
- Role
- Verification Status: "Verified via Google Sign-In"

### **Security:**
- ✅ Only real Google accounts can register
- ✅ No fake emails
- ✅ No CORS issues
- ✅ Backend validates everything
- ✅ Duplicate prevention
- ✅ Automatic confirmation emails

---

## 🎯 **Architecture**

```
User → Google Sign-In → Verified Email
  ↓
Registration Form (email pre-filled & locked)
  ↓
Vercel Backend API (validates + no CORS)
  ↓
Google Apps Script (saves to sheet + sends email)
  ↓
Google Sheets (data with ✅ verified mark)
```

---

## 🚨 **Troubleshooting**

### **Google Sign-In button not showing:**
- Check if Client ID is correct
- Check if JavaScript origins are added in Google Cloud Console
- Clear browser cache

### **"Invalid Client ID" error:**
- Double-check the Client ID in index.html
- Make sure you copied the entire ID
- Verify the project is enabled in Google Cloud Console

### **CORS errors:**
- Make sure you deployed to Vercel (not opening file locally)
- Check that `api/register.js` exists
- Verify `vercel.json` is in root directory

### **Email not pre-filling:**
- Check browser console for JavaScript errors
- Verify Google Sign-In callback is working
- Check that form ID is correct

---

## 🎉 **Success Checklist**

- [ ] Created Google Cloud project
- [ ] Enabled Google Identity API
- [ ] Created OAuth Client ID
- [ ] Added authorized JavaScript origins
- [ ] Copied Client ID to index.html
- [ ] Updated Google Apps Script with backend-apps-script.js
- [ ] Deployed Apps Script with "Anyone" access
- [ ] Deployed website to Vercel
- [ ] Tested Google Sign-In
- [ ] Tested form submission
- [ ] Verified data in Google Sheet with ✅ mark
- [ ] Received confirmation email

---

## 🎯 **Final Result**

You now have a **professional, secure, CORS-free registration system** with:
- ✅ Google email verification
- ✅ No CORS issues
- ✅ Verified emails only
- ✅ Smooth user experience
- ✅ Automatic confirmation emails
- ✅ Production-ready

**This is the complete, enterprise-grade solution!** 🚀