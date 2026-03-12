# Google Sheets Integration Setup Guide

## Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "DevOps Workshop Registrations"
4. Copy the Sheet ID from the URL (the long string between `/d/` and `/edit`)
   - Example: `https://docs.google.com/spreadsheets/d/1ABC123DEF456GHI789JKL/edit`
   - Sheet ID: `1ABC123DEF456GHI789JKL`

## Step 2: Create Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click "New Project"
3. Replace the default code with the code from `google-apps-script.js`
4. Replace `YOUR_GOOGLE_SHEET_ID_HERE` with your actual Sheet ID
5. Save the project (name it "Workshop Registration Handler")

## Step 3: Deploy as Web App

1. In Google Apps Script, click "Deploy" → "New deployment"
2. Choose type: "Web app"
3. Set execute as: "Me"
4. Set access: **"Anyone with a Google account"** (This is the key security feature!)
5. Click "Deploy"
6. Copy the Web App URL (it will look like: `https://script.google.com/macros/s/ABC123.../exec`)

## Step 4: Update Your Website

1. In your `index.html` file, find this line:
   ```javascript
   const response = await fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
   ```
2. Replace `YOUR_GOOGLE_APPS_SCRIPT_URL` with your actual Web App URL

## Step 5: Test the Integration

1. Open your website
2. Fill out the registration form
3. Submit the form
4. Check your Google Sheet - the data should appear automatically!

## Data Structure

Your Google Sheet will have these columns:
- **Timestamp**: When the registration was submitted
- **Full Name**: Registrant's name
- **Email (Verified)**: Email address with verification checkmark
- **Phone**: Phone number
- **Company**: Company/Organization (optional)
- **Workshop Date**: Selected workshop date
- **Experience Level**: Beginner/Intermediate/Advanced
- **Current Role**: Developer/DevOps Engineer/etc.
- **Google Account**: The authenticated Google account used

## Security Features

✅ **Email Verification**: Only valid Google accounts can register
✅ **Duplicate Prevention**: Same email cannot register twice
✅ **Authentication Required**: Users must sign in with Google
✅ **Email Matching**: Submitted email must match signed-in account
✅ **Automatic Confirmation**: Verified users get confirmation emails

## Optional Enhancements

### Email Notifications
To receive email notifications when someone registers:
1. In Google Apps Script, add this to the end of `doPost` function:
   ```javascript
   // Send notification email to admin
   GmailApp.sendEmail(
     'your-email@example.com',
     'New Workshop Registration',
     `New registration from ${data.fullName} (${data.email})`
   );
   ```

### Automatic Confirmation Emails
The script includes a function to send confirmation emails to registrants. To enable:
1. Uncomment the email sending code in the script
2. Customize the email template as needed

## Troubleshooting

### Common Issues:
1. **CORS Error**: Make sure the Web App is deployed with "Anyone" access
2. **Permission Error**: Run the script once manually to grant permissions
3. **Sheet Not Found**: Double-check the Sheet ID is correct
4. **Data Not Appearing**: Check the Apps Script execution log for errors

### Testing:
- Use the Apps Script editor's "Run" button to test the function
- Check the execution transcript for any errors
- Verify the Sheet ID and Web App URL are correct

## Security Notes

- The Web App URL should be kept secure
- Consider adding basic validation in the Apps Script
- Monitor the sheet for spam submissions
- You can add IP restrictions if needed

## Support

If you encounter issues:
1. Check the Google Apps Script execution log
2. Verify all URLs and IDs are correct
3. Test with a simple form submission first
4. Check Google Sheets permissions

---

Once set up, your registration form will automatically save all submissions to Google Sheets in real-time!