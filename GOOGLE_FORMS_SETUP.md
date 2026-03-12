# Google Forms Setup (CORS-Free Solution)

## Why Google Forms?
- ✅ No CORS issues
- ✅ Built-in spam protection
- ✅ Automatic data validation
- ✅ Easy to set up
- ✅ Connects directly to Google Sheets

## Step 1: Create Google Form

1. Go to [forms.google.com](https://forms.google.com)
2. Click "Blank form"
3. Title: "DevOps Workshop Registration"

## Step 2: Add Form Fields

Add these questions in order:

1. **Full Name** (Short answer, Required)
2. **Email Address** (Short answer, Required, Email validation)
3. **Phone Number** (Short answer, Required)
4. **Company/Organization** (Short answer, Optional)
5. **Workshop Date** (Multiple choice, Required)
   - April 04, 2026
   - April 11, 2026
6. **Experience Level** (Multiple choice, Required)
   - Beginner
   - Intermediate
   - Advanced
7. **Current Role** (Multiple choice, Required)
   - Developer
   - DevOps Engineer
   - System Admin
   - Student
   - Other

## Step 3: Get Form URL and Field IDs

1. Click "Send" button
2. Copy the form URL (looks like: `https://docs.google.com/forms/d/e/FORM_ID/viewform`)
3. Change `viewform` to `formResponse` in the URL
4. To get field IDs:
   - Right-click on each field → "Inspect element"
   - Look for `name="entry.XXXXXXXX"`
   - Note down each entry ID

## Step 4: Update Your Website

Replace these placeholders in your `index.html`:

```javascript
// Replace with your actual Google Form URL
const googleFormURL = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';

// Replace with actual entry IDs from your form
formData.append('entry.FULLNAME_ID', form.fullName.value);
formData.append('entry.EMAIL_ID', form.email.value);
// ... etc for all fields
```

## Step 5: Connect to Google Sheets

1. In your Google Form, click "Responses" tab
2. Click the Google Sheets icon
3. Choose "Create a new spreadsheet"
4. Your form responses will automatically appear in the sheet!

## Benefits of This Approach

- ✅ **No CORS issues** - Forms work from any domain
- ✅ **Built-in validation** - Google handles email validation
- ✅ **Spam protection** - Google's built-in security
- ✅ **Automatic sheets** - Data flows directly to Google Sheets
- ✅ **Mobile friendly** - Works perfectly on all devices
- ✅ **Free forever** - No costs or limits

## Optional: Add Email Notifications

1. In Google Sheets, go to Extensions → Apps Script
2. Add this code to send notifications:

```javascript
function onFormSubmit(e) {
  const values = e.values;
  const email = values[2]; // Email is in column 2
  const name = values[1];  // Name is in column 1
  
  // Send confirmation email
  GmailApp.sendEmail(
    email,
    'Workshop Registration Confirmed',
    `Dear ${name}, your registration has been confirmed!`
  );
}
```

3. Set up trigger: Edit → Current project's triggers → Add trigger
4. Choose: onFormSubmit, From spreadsheet, On form submit

This approach is much more reliable and avoids all CORS issues!