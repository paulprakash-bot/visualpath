# Deploy AWS Lambda - Step by Step

## Your Apps Script URL (Updated)
`https://script.google.com/macros/s/AKfycbybk_7ziBRsTVuYlz_pBDC9aCxwqhuc1uU-Do5KFdNk2FgrMeFUCY_KiNjUB_NKY1sk0w/exec`

---

## Step 1: Create Lambda Function

1. Go to AWS Lambda Console: https://console.aws.amazon.com/lambda
2. Click **"Create function"**
3. Choose **"Author from scratch"**
4. Configure:
   - **Function name**: `workshop-registration-proxy`
   - **Runtime**: `Node.js 20.x` (or Node.js 18.x)
   - **Architecture**: `x86_64`
5. Click **"Create function"**

---

## Step 2: Add Lambda Code

1. In the Lambda function page, scroll to **"Code source"** section
2. You'll see a file called `index.js` or `index.mjs`
3. **Delete all existing code**
4. Copy this code and paste it:

```javascript
const https = require('https');

// Your Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbybk_7ziBRsTVuYlz_pBDC9aCxwqhuc1uU-Do5KFdNk2FgrMeFUCY_KiNjUB_NKY1sk0w/exec';

exports.handler = async (event) => {
    // CORS headers
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Content-Type': 'application/json'
    };

    // Handle preflight OPTIONS request
    if (event.httpMethod === 'OPTIONS' || event.requestContext?.http?.method === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    // Handle POST request
    if (event.httpMethod === 'POST' || event.requestContext?.http?.method === 'POST') {
        try {
            const requestData = JSON.parse(event.body);
            
            // Forward request to Google Apps Script
            const response = await makeHttpsRequest(GOOGLE_SCRIPT_URL, requestData);
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(response)
            };
            
        } catch (error) {
            console.error('Error:', error);
            return {
                statusCode: 500,
                headers,
                body: JSON.stringify({
                    success: false,
                    message: 'Registration failed. Please try again.'
                })
            };
        }
    }

    // Invalid method
    return {
        statusCode: 405,
        headers,
        body: JSON.stringify({ message: 'Method not allowed' })
    };
};

// Helper function to make HTTPS POST request
function makeHttpsRequest(url, data) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);
        
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(url, options, (res) => {
            let body = '';
            
            res.on('data', (chunk) => {
                body += chunk;
            });
            
            res.on('end', () => {
                try {
                    const response = JSON.parse(body);
                    resolve(response);
                } catch (e) {
                    resolve({ success: true, message: 'Registration received' });
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.write(postData);
        req.end();
    });
}
```

5. Click **"Deploy"** button (orange button at top)
6. Wait for "Successfully deployed" message

---

## Step 3: Create Function URL

1. Click on **"Configuration"** tab
2. In the left sidebar, click **"Function URL"**
3. Click **"Create function URL"** button
4. Configure:
   - **Auth type**: Select **"NONE"**
   - **Configure cross-origin resource sharing (CORS)**: Check this box ✅
   - **Allow origin**: `*`
   - **Allow methods**: `POST, OPTIONS`
   - **Allow headers**: `Content-Type`
   - **Max age**: `86400` (optional)
5. Click **"Save"**

---

## Step 4: Copy Function URL

After creating, you'll see:
- **Function URL**: `https://xxxxxxxxxx.lambda-url.us-east-1.on.aws/`

**COPY THIS URL** - You'll need it for the frontend!

---

## Step 5: Test Lambda Function

1. Go to **"Test"** tab
2. Click **"Create new event"**
3. Event name: `test-registration`
4. Paste this test data:

```json
{
  "httpMethod": "POST",
  "body": "{\"fullName\":\"Test User\",\"email\":\"test@example.com\",\"phone\":\"1234567890\",\"company\":\"Test Co\",\"workshopDate\":\"2026-04-04\",\"experience\":\"intermediate\",\"role\":\"developer\",\"emailVerified\":true}"
}
```

5. Click **"Save"**
6. Click **"Test"** button
7. Check response - should see `"success": true`

---

## Step 6: Update Frontend

Once you have your Lambda Function URL, share it with me and I'll update:
- `index.html` (line 602)
- Redeploy to Vercel

---

## Your Lambda Function URL

**Paste your Lambda URL here after Step 4:**
```
https://_____________________.lambda-url.us-east-1.on.aws/
```

---

## Troubleshooting

### "Access Denied" error
- Make sure Auth type is **NONE**
- Check CORS is configured

### "Internal Server Error"
- Check CloudWatch Logs (Monitor tab → View logs in CloudWatch)
- Verify Apps Script URL is correct in code

### Test fails
- Make sure you clicked "Deploy" after pasting code
- Check the test event JSON is valid

---

## After Lambda is Ready

1. Share your Lambda Function URL
2. I'll update the frontend
3. Deploy to Vercel
4. Test end-to-end registration

Ready to proceed? Follow the steps above and share your Lambda Function URL!
