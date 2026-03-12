// AWS Lambda Function - Workshop Registration Proxy
// This handles CORS and forwards requests to Google Apps Script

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
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    // Handle POST request
    if (event.httpMethod === 'POST') {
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
