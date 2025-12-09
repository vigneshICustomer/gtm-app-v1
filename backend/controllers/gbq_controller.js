import axios from "axios";
import express from "express";


const router = express.Router();
export const handleGBQcode = async (req, res) => {
    const authCode = req.query.code;
    const state = req.query.state;
    let userId;
    let source;

    try {
        const parsedState = JSON.parse(state);
        userId = parsedState.user_id;
        source = parsedState.source;
        console.log(userId, "user_id")
        console.log(source, "source")
    } catch (err) {
        console.error('Invalid state parameter:', err.message);
        return res.redirect(`${getRedirectUrl('unknown')}?gbq_success=false&error=Invalid state parameter`);
    }

    const payload = JSON.stringify({
        "user_id": userId,
        "code": authCode,
        "token": "X9L2aK7pRmWQ5ZGbN1vJf8Y3X4DTd"
      });
    console.log(payload, "payload")
    try {
        const response = await axios.post(
            'https://37mee35hvv54cvkjxmpsch33na0ufanb.lambda-url.us-east-1.on.aws/gbq-oauth-flow',
            payload,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('Response from external API:', response.data);

        return res.redirect(`${getRedirectUrl(source)}?gbq_success=true`);
    } catch (error) {
        // Build comprehensive error details
        const errorDetails = {
            message: error.message,
            stack: error.stack,
            name: error.name,
            responseData: error.response?.data,
            responseStatus: error.response?.status,
            responseStatusText: error.response?.statusText,
            responseHeaders: error.response?.headers,
            requestURL: error.config?.url,
            requestMethod: error.config?.method,
            requestHeaders: error.config?.headers,
            requestData: error.config?.data
            // Include payload details
            // requestPayload: payload
        };

        // Log complete error object for debugging
        console.log('Detailed BigQuery OAuth Error:', JSON.stringify(errorDetails, null, 2));

        // Create a detailed error message for the user
        const detailedError = [
            `Error Type: ${error.name}`,
            `Message: ${error.message}`, 
            `Status: ${error.response?.status || 'N/A'}`,
            `API Response: ${JSON.stringify(error.response?.data || 'N/A')}`,
            // `Request Payload: ${payload}`,
            `Stack Trace: ${error.stack}`
        ].join(' | ');

        return res.redirect(`${getRedirectUrl(source)}?gbq_success=false&error=${encodeURIComponent(detailedError)}`);
    }
};

const getRedirectUrl = (source) => {
    switch (source) {
        case 'local':
            return 'http://localhost:3000/settings';
        case 'staging':
            return 'https://app.icustomer.ai/settings';
        case 'production':
            return 'https://app.gtmcopilot.com/settings';
        case 'onboarding':
            return 'https://onboard.icustomer.ai/integration';
        default:
            return 'https://app.gtmcopilot.com/settings';
    }
};
export default router;
