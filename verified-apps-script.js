// Google Apps Script with Email Verification + CORS Support
// Deploy with "Anyone with a Google account" access

function doPost(e) {
  try {
    // Get authenticated user's email
    const userEmail = Session.getActiveUser().getEmail();
    
    // If no authenticated user, reject
    if (!userEmail) {
      return createCORSResponse({
        status: 'error',
        message: 'Please sign in with your Google account to register'
      });
    }
    
    const data = JSON.parse(e.postData.contents);
    
    // Verify submitted email matches Google account
    if (data.email.toLowerCase() !== userEmail.toLowerCase()) {
      return createCORSResponse({
        status: 'error',
        message: 'Email must match your signed-in Google account'
      });
    }
    
    // Open Google Sheet
    const SHEET_ID = '1QR2PwjwORznxPKNQ133CF1VPhCHvnbjeO8sPcr4CZqQ';
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Check for duplicate registrations
    if (sheet.getLastRow() > 1) {
      const emailColumn = sheet.getRange(2, 3, sheet.getLastRow() - 1, 1).getValues();
      const existingEmails = emailColumn.flat().map(email => email.toString().toLowerCase());
      
      if (existingEmails.includes(data.email.toLowerCase())) {
        return createCORSResponse({
          status: 'error',
          message: 'This email is already registered for the workshop'
        });
      }
    }
    
    // Create headers if needed
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp', 'Full Name', 'Email (Verified)', 'Phone', 
        'Company', 'Workshop Date', 'Experience', 'Role', 'Status'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4f46e5');
      headerRange.setFontColor('white');
    }
    
    // Add verified registration
    const rowData = [
      new Date(),
      data.fullName,
      data.email + ' ✓ Verified',
      data.phone,
      data.company || 'Not specified',
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026',
      data.experience,
      data.role,
      'Verified via Google Account'
    ];
    
    sheet.appendRow(rowData);
    sheet.autoResizeColumns(1, 9);
    
    // Send confirmation email
    sendVerificationConfirmation(data.email, data.fullName, 
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026');
    
    return createCORSResponse({
      status: 'success',
      message: 'Registration confirmed with verified Google account!'
    });
      
  } catch (error) {
    return createCORSResponse({
      status: 'error',
      message: 'Registration failed: ' + error.toString()
    });
  }
}

// Handle preflight OPTIONS requests and GET requests
function doGet(e) {
  return createCORSResponse({ message: 'Service is running' });
}

// Create response with proper CORS headers
function createCORSResponse(data) {
  const output = ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
  
  // Note: Google Apps Script doesn't support custom headers in the traditional way
  // But when deployed with proper access settings, CORS is handled automatically
  return output;
}

function sendVerificationConfirmation(email, name, workshopDate) {
  const subject = '✅ Workshop Registration Verified - DevOps Reimagined with AI';
  const body = `
Dear ${name},

🎉 Your workshop registration has been VERIFIED and CONFIRMED!

✅ Email Verified: ${email}
✅ Google Account Authenticated
✅ Registration Status: CONFIRMED

📋 Workshop Details:
📅 Date: ${workshopDate}
⏰ Time: 10:00 AM - 4:00 PM IST
💻 Format: Live Online Workshop

🚀 What You'll Learn:
• Build Intelligent CI/CD Pipelines
• Implement Predictive Monitoring  
• Automate Complex Workflows

📧 Next Steps:
• Workshop link will be sent 24 hours before the event
• Materials and resources will be shared via email
• Join our community for updates

We're excited to have you join us!

Best regards,
VisualPath Team

---
This confirmation was sent to a verified Google account.
  `;
  
  try {
    GmailApp.sendEmail(email, subject, body);
  } catch (error) {
    console.error('Failed to send confirmation email:', error);
  }
}