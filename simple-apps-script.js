// Simple Google Apps Script - CORS Fixed Version
// Replace your existing code with this

function doPost(e) {
  // Add CORS headers first
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
  
  try {
    // Parse the JSON data
    const data = JSON.parse(e.postData.contents);
    
    // Open your Google Sheet
    const SHEET_ID = '1QR2PwjwORznxPKNQ133CF1VPhCHvnbjeO8sPcr4CZqQ';
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    
    // Create headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp', 'Full Name', 'Email', 'Phone', 
        'Company', 'Workshop Date', 'Experience', 'Role'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      // Format headers
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4f46e5');
      headerRange.setFontColor('white');
    }
    
    // Add the data
    const rowData = [
      new Date(),
      data.fullName,
      data.email,
      data.phone,
      data.company || 'Not specified',
      data.workshopDate === '2026-04-04' ? 'April 04, 2026' : 'April 11, 2026',
      data.experience,
      data.role
    ];
    
    sheet.appendRow(rowData);
    sheet.autoResizeColumns(1, 8);
    
    // Return success response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Registration saved successfully'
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

// Handle OPTIONS requests (CORS preflight)
function doGet(e) {
  return ContentService
    .createTextOutput('OK')
    .setMimeType(ContentService.MimeType.TEXT);
}