// Google Apps Script code to save form data to Google Sheets
// Deploy this as a web app with "Anyone with a Google account" access

function doPost(e) {
  try {
    // Get the user's email from their Google account
    const userEmail = Session.getActiveUser().getEmail();
    
    // If no user email, they're not authenticated
    if (!userEmail) {
      return ContentService
        .createTextOutput(JSON.stringify({
          status: 'error',
          message: 'Please sign in with your Google account to register'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Parse the JSON data from the request
    const data = JSON.parse(e.postData.contents);
    
    // Validate that the submitted email matches the authenticated Google account
    if (data.email.toLowerCase() !== userEmail.toLowerCase()) {
      return ContentService
        .createTextOutput(JSON.stringify({
          status: 'error',
          message: 'Email must match your signed-in Google account'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Open your Google Sheet
    const SHEET_ID = '1QR2PwjwORznxPKNQ133CF1VPhCHvnbjeO8sPcr4CZqQ';
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Check for duplicate registrations
    const emailColumn = 3; // Email is in column C (3rd column)
    const existingEmails = sheet.getRange(2, emailColumn, sheet.getLastRow() - 1, 1).getValues().flat();
    
    if (existingEmails.includes(data.email)) {
      return ContentService
        .createTextOutput(JSON.stringify({
          status: 'error',
          message: 'This email is already registered for the workshop'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Check if headers exist, if not create them
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp',
        'Full Name',
        'Email (Verified)',
        'Phone',
        'Company',
        'Workshop Date',
        'Experience Level',
        'Current Role',
        'Google Account'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      // Format headers
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4f46e5');
      headerRange.setFontColor('white');
    }
    
    // Prepare the row data
    const rowData = [
      new Date(data.timestamp),
      data.fullName,
      data.email + ' ✓', // Mark as verified
      data.phone,
      data.company,
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026',
      data.experience,
      data.role,
      userEmail // Store the authenticated Google account
    ];
    
    // Add the data to the sheet
    sheet.appendRow(rowData);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, 9);
    
    // Send confirmation email
    sendConfirmationEmail(data.email, data.fullName, 
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026');
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Registration saved successfully with verified email'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Failed to save registration: ' + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Send confirmation email to verified users
function sendConfirmationEmail(email, name, workshopDate) {
  const subject = 'Workshop Registration Confirmed - DevOps Reimagined with AI';
  const body = `
Dear ${name},

Thank you for registering for our "DevOps Reimagined with AI" workshop!

✅ Your registration has been confirmed with verified email: ${email}

Workshop Details:
📅 Date: ${workshopDate}
⏰ Time: 10:00 AM - 4:00 PM IST
💻 Format: Live Online Workshop

What's Next:
• You will receive the workshop link 24 hours before the event
• Workshop materials will be shared via email
• Join our community for updates and networking

Workshop Highlights:
🚀 Build Intelligent CI/CD Pipelines
🔍 Implement Predictive Monitoring
⚡ Automate Complex Workflows

We're excited to have you join us!

Best regards,
VisualPath Team

---
This email was sent to a verified Google account.
  `;
  
  try {
    GmailApp.sendEmail(email, subject, body);
  } catch (error) {
    console.error('Failed to send confirmation email:', error);
  }
}