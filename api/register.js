// Vercel Serverless Function - Backend Proxy with Email Verification
// This handles CORS and communicates with Google Apps Script

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const formData = req.body;

    // Validate required fields
    if (!formData.fullName || !formData.email || !formData.phone) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields'
      });
    }

    // Verify email is from Google Sign-In
    if (!formData.emailVerified) {
      return res.status(400).json({
        status: 'error',
        message: 'Email must be verified with Google Sign-In'
      });
    }

    // Forward to Google Apps Script
    const googleScriptUrl = 'https://script.google.com/macros/s/AKfycbwVVk1wwLEefvuP3Du1jutULJPbJfCaR4PSQ7FDu0LNYL6A1lpSp7S6ly3gTrw03J_Ung/exec';
    
    const response = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    // Return the response from Google Apps Script
    return res.status(200).json(result);

  } catch (error) {
    console.error('Backend error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error: ' + error.message
    });
  }
}