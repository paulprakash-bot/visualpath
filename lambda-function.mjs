// AWS Lambda Function - Workshop Registration Proxy
// This handles CORS and forwards requests to Google Apps Script

import https from 'https';

// Retrieve from Environment Variable
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

export const handler = async (event) => {
    console.log('Event Received:', JSON.stringify(event));

    // Determine HTTP Method (Handle v1.0 and v2.0 payloads)
    const method = event.httpMethod || event.requestContext?.http?.method;
    
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
    };

    if (!GOOGLE_SCRIPT_URL) {
        console.error('Configuration Error: GOOGLE_SCRIPT_URL is not set.');
        return {
            statusCode: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            body: JSON.stringify({ success: false, message: 'Server configuration error: Missing GOOGLE_SCRIPT_URL' })
        };
    }

    if (method === 'OPTIONS') {
        console.log('Handling OPTIONS request');
        return { statusCode: 200, headers: corsHeaders, body: '' };
    }

    if (method !== 'POST') {
        console.log('Invalid method:', method);
        return {
            statusCode: 405,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: `Method ${method} not allowed. Please use POST.` })
        };
    }

    try {
        // Handle Base64 encoded body
        let bodyContent = event.body;
        if (event.isBase64Encoded) {
            bodyContent = Buffer.from(event.body, 'base64').toString('utf8');
        }

        let requestData;
        try {
            requestData = typeof bodyContent === 'string' ? JSON.parse(bodyContent) : bodyContent;
        } catch (e) {
            console.error('JSON Parse Error:', e);
            return {
                statusCode: 400,
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                body: JSON.stringify({ success: false, message: 'Invalid JSON payload' })
            };
        }
        
        console.log('Forwarding Request to Google...', requestData);
        const response = await makeHttpsRequest(GOOGLE_SCRIPT_URL, requestData);
        console.log('Received response from Google:', response);
        
        return {
            statusCode: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            body: JSON.stringify(response)
        };
        
    } catch (error) {
        console.error('Execution Error:', error);
        return {
            statusCode: 502,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                success: false,
                message: 'Error communicating with registration service.',
                details: error.message
            })
        };
    }
};

function makeHttpsRequest(url, data, followRedirectCount = 0) {
    return new Promise((resolve, reject) => {
        if (followRedirectCount > 5) return reject(new Error('Too many redirects'));

        const postData = JSON.stringify(data);
        const urlObj = new URL(url);
        
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname + urlObj.search,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            },
            followRedirect: false
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                console.log('Response status:', res.statusCode);
                console.log('Response body:', body);
                
                // If redirect, follow with GET
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    console.log(`Following redirect to: ${res.headers.location}`);
                    return resolve(makeHttpsGetRequest(res.headers.location, followRedirectCount + 1));
                }
                
                // Try to parse as JSON
                try {
                    const jsonResponse = JSON.parse(body);
                    resolve(jsonResponse);
                } catch (e) {
                    console.error('Failed to parse JSON:', e);
                    // If not JSON but successful status, return as success
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ success: true, message: 'Registration successful', data: body });
                    } else {
                        reject(new Error(`Upstream returned ${res.statusCode}: ${body}`));
                    }
                }
            });
        });

        req.on('error', (e) => {
            console.error('Request error:', e);
            reject(e);
        });
        
        req.on('timeout', () => {
            console.error('Request timeout');
            req.destroy();
            reject(new Error('Request timeout'));
        });
        
        req.setTimeout(25000); // 25 second timeout
        req.write(postData);
        req.end();
    });
}

function makeHttpsGetRequest(url, followRedirectCount = 0) {
    return new Promise((resolve, reject) => {
        if (followRedirectCount > 5) return reject(new Error('Too many redirects'));

        const urlObj = new URL(url);
        
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname + urlObj.search,
            method: 'GET'
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                console.log('GET Response status:', res.statusCode);
                console.log('GET Response body:', body.substring(0, 200)); // Log first 200 chars
                
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    console.log(`Following redirect to: ${res.headers.location}`);
                    return resolve(makeHttpsGetRequest(res.headers.location, followRedirectCount + 1));
                }

                try {
                    const jsonResponse = JSON.parse(body);
                    resolve(jsonResponse);
                } catch (e) {
                    console.error('Failed to parse GET JSON:', e);
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ success: true, message: 'Registration successful', data: body });
                    } else {
                        reject(new Error(`Upstream returned ${res.statusCode}: ${body.substring(0, 100)}`));
                    }
                }
            });
        });

        req.on('error', (e) => {
            console.error('GET Request error:', e);
            reject(e);
        });
        
        req.on('timeout', () => {
            console.error('GET Request timeout');
            req.destroy();
            reject(new Error('GET Request timeout'));
        });
        
        req.setTimeout(25000); // 25 second timeout
        req.end();
    });
}
