// Final Google Apps Script for Workshop Registration
// Deploy with "Anyone" access

function doPost(e) {
  try {
    // Parse the JSON data
    const data = JSON.parse(e.postData.contents);
    
    // Open Google Sheet
    const SHEET_ID = '1QR2PwjwORznxPKNQ133CF1VPhCHvnbjeO8sPcr4CZqQ';
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Check for duplicate registrations
    if (sheet.getLastRow() > 1) {
      const emailColumn = sheet.getRange(2, 3, sheet.getLastRow() - 1, 1).getValues();
      const existingEmails = emailColumn.flat().map(email => email.toString().toLowerCase().replace(' ✅ Verified', ''));
      
      const submittedEmail = data.email.toLowerCase();
      if (existingEmails.includes(submittedEmail)) {
        return ContentService
          .createTextOutput(JSON.stringify({
            status: 'error',
            message: 'This email is already registered for the workshop'
          }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    // Create headers if needed
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp', 
        'Full Name', 
        'Email (Verified)', 
        'Phone', 
        'Company', 
        'Workshop Date', 
        'Experience', 
        'Role', 
        'Verification Status'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4f46e5');
      headerRange.setFontColor('white');
    }
    
    // Add registration with verification status
    const rowData = [
      new Date(),
      data.fullName,
      data.email + (data.emailVerified ? ' ✅ Verified' : ''),
      data.phone,
      data.company || 'Not specified',
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026',
      data.experience,
      data.role,
      data.emailVerified ? 'Verified via Google Sign-In' : 'Not Verified'
    ];
    
    sheet.appendRow(rowData);
    sheet.autoResizeColumns(1, 9);
    
    // Send confirmation email
    sendConfirmationEmail(
      data.email, 
      data.fullName, 
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026',
      data.emailVerified
    );
    
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Registration confirmed successfully!'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Registration failed: ' + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendConfirmationEmail(email, name, workshopDate, isVerified) {
  const verificationBadge = isVerified ? '✅ Verified via Google' : '';
  const subject = '🎉 Workshop Registration Confirmed - DevOps Reimagined with AI';
  const body = `
Dear ${name},

Thank you for registering for our "DevOps Reimagined with AI" workshop!

${verificationBadge}
Registration Status: CONFIRMED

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
Workshop Registration System
  `;
  
  try {
    GmailApp.sendEmail(email, subject, body);
  } catch (error) {
    console.error('Failed to send confirmation email:', error);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('Workshop Registration API is running')
    .setMimeType(ContentService.MimeType.TEXT);
}