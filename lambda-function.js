// AWS Lambda Function for Workshop Registration
// Handles CORS + Google Email Verification + Google Sheets Integration

exports.handler = async (event) => {
    // CORS Headers
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Content-Type': 'application/json'
    };
    
    // Handle preflight OPTIONS request
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers: headers,
            body: JSON.stringify({ message: 'OK' })
        };
    }
    
    // Only allow POST
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: headers,
            body: JSON.stringify({
                status: 'error',
                message: 'Method not allowed'
            })
        };
    }
    
    try {
        // Parse request body
        const formData = JSON.parse(event.body);
        
        // Validate required fields
        if (!formData.fullName || !formData.email || !formData.phone) {
            return {
                statusCode: 400,
                headers: headers,
                body: JSON.stringify({
                    status: 'error',
                    message: 'Missing required fields: fullName, email, or phone'
                })
            };
        }
        
        // Verify email is from Google Sign-In
        if (!formData.emailVerified) {
            return {
                statusCode: 400,
                headers: headers,
                body: JSON.stringify({
                    status: 'error',
                    message: 'Email must be verified with Google Sign-In'
                })
            };
        }
        
        // Google Apps Script URL
        const googleScriptUrl = 'https://script.google.com/macros/s/AKfycbwVVk1wwLEefvuP3Du1jutULJPbJfCaR4PSQ7FDu0LNYL6A1lpSp7S6ly3gTrw03J_Ung/exec';
        
        // Forward to Google Apps Script
        const response = await fetch(googleScriptUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        // Return response from Google Apps Script
        return {
            statusCode: 200,
            headers: headers,
            body: JSON.stringify(result)
        };
        
    } catch (error) {
        console.error('Lambda error:', error);
        return {
            statusCode: 500,
            headers: headers,
            body: JSON.stringify({
                status: 'error',
                message: 'Server error: ' + error.message
            })
        };
    }
};