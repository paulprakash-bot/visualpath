# AWS Lambda Deployment Guide

## 🎯 **What You're Building:**

```
Frontend (Vercel) → AWS Lambda → Google Apps Script → Google Sheets
                    (No CORS!)
```

---

## 📋 **Step 1: Create Lambda Function**

### **1.1 Go to AWS Console**
1. Sign in to [AWS Console](https://console.aws.amazon.com/)
2. Search for "Lambda" in the search bar
3. Click "Create function"

### **1.2 Configure Function**
- **Function name:** `workshop-registration`
- **Runtime:** Node.js 18.x (or latest)
- **Architecture:** x86_64
- **Permissions:** Create a new role with basic Lambda permissions
- Click **"Create function"**

### **1.3 Add Function Code**
1. In the "Code" tab, delete the default code
2. Copy the entire code from `lambda-function.js`
3. Paste it into the Lambda editor
4. Click **"Deploy"**

---

## 📋 **Step 2: Create API Gateway**

### **2.1 Add Trigger**
1. In your Lambda function, click **"Add trigger"**
2. Select **"API Gateway"**
3. Choose **"Create a new API"**
4. API type: **HTTP API** (simpler and cheaper)
5. Security: **Open** (CORS is handled in code)
6. Click **"Add"**

### **2.2 Get API Endpoint**
After creating the trigger, you'll see:
```
API endpoint: https://abc123xyz.execute-api.us-east-1.amazonaws.com/default/workshop-registration
```

**Copy this URL** - this is your Lambda endpoint!

---

## 📋 **Step 3: Configure CORS (Optional)**

If you want extra CORS configuration in API Gateway:

1. Go to **API Gateway** console
2. Select your API
3. Click **"CORS"**
4. Add:
   - **Access-Control-Allow-Origin:** `*`
   - **Access-Control-Allow-Methods:** `POST, OPTIONS`
   - **Access-Control-Allow-Headers:** `Content-Type`
5. Click **"Save"**

---

## 📋 **Step 4: Update Frontend**

Update your `index.html` with the Lambda endpoint:

```javascript
// Find this line (around line 550):
const response = await fetch('/api/register', {

// Replace with your Lambda URL:
const response = await fetch('https://abc123xyz.execute-api.us-east-1.amazonaws.com/default/workshop-registration', {
```

---

## 📋 **Step 5: Test the API**

### **Test with cURL:**
```bash
curl -X POST https://YOUR_LAMBDA_URL \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "company": "Test Corp",
    "workshopDate": "2026-04-04",
    "experience": "intermediate",
    "role": "developer",
    "emailVerified": true,
    "googleUser": "Test User"
  }'
```

### **Expected Response:**
```json
{
  "status": "success",
  "message": "Registration confirmed with verified Google account!"
}
```

---

## 💰 **AWS Lambda Pricing**

### **Free Tier (First 12 months):**
- 1 Million requests per month - **FREE**
- 400,000 GB-seconds compute time - **FREE**

### **After Free Tier:**
- $0.20 per 1 million requests
- $0.0000166667 per GB-second

### **For Your Workshop:**
- 1,000 registrations = **$0.0002** (basically free!)
- Even 10,000 registrations = **$0.002**

**Cost: Essentially FREE** 🎉

---

## 🔧 **Lambda Configuration (Optional Optimization)**

### **Memory:**
- Default: 128 MB (sufficient)
- Can increase if needed

### **Timeout:**
- Default: 3 seconds
- Recommended: 10 seconds (for Google Apps Script calls)

To change:
1. Go to **Configuration** tab
2. Click **General configuration**
3. Click **Edit**
4. Set Timeout to **10 seconds**
5. Click **Save**

---

## 📊 **Monitoring**

### **View Logs:**
1. Go to **Monitor** tab in Lambda
2. Click **"View logs in CloudWatch"**
3. See all requests and errors

### **Metrics:**
- Invocations
- Duration
- Errors
- Throttles

---

## 🚨 **Troubleshooting**

### **Issue: CORS Error**
- Check CORS headers in Lambda code
- Verify API Gateway CORS settings
- Clear browser cache

### **Issue: 502 Bad Gateway**
- Check Lambda logs in CloudWatch
- Verify Google Apps Script URL is correct
- Check Lambda timeout (increase to 10s)

### **Issue: Function Timeout**
- Increase timeout in Lambda configuration
- Check Google Apps Script is responding

### **Issue: Invalid Response**
- Check Lambda logs for errors
- Verify request body format
- Test Google Apps Script directly

---

## ✅ **Deployment Checklist**

- [ ] Created Lambda function
- [ ] Added function code from `lambda-function.js`
- [ ] Deployed Lambda function
- [ ] Created API Gateway trigger
- [ ] Copied Lambda endpoint URL
- [ ] Updated `index.html` with Lambda URL
- [ ] Configured timeout to 10 seconds
- [ ] Tested with cURL
- [ ] Deployed frontend to Vercel
- [ ] Tested complete registration flow
- [ ] Verified data in Google Sheet
- [ ] Checked confirmation email received

---

## 🎯 **Architecture Summary**

```
User Browser
    ↓
Google Sign-In (Email Verification)
    ↓
Frontend Form (Vercel)
    ↓
AWS Lambda (CORS + Validation)
    ↓
Google Apps Script
    ↓
Google Sheets (Data Storage)
    ↓
Gmail (Confirmation Email)
```

---

## 🎉 **Benefits of This Setup**

✅ **No CORS Issues** - Lambda handles all CORS
✅ **Google Email Verification** - Only verified emails
✅ **Scalable** - Lambda scales automatically
✅ **Cost Effective** - Essentially free
✅ **Reliable** - AWS infrastructure
✅ **Secure** - Validation at Lambda level
✅ **Fast** - Low latency
✅ **Easy to Monitor** - CloudWatch logs

---

## 🚀 **You're Done!**

Once deployed:
1. Users sign in with Google
2. Fill registration form
3. Submit → Lambda → Google Sheets
4. Receive confirmation email
5. No CORS errors!

**Professional, scalable, production-ready solution!** 🎯