const axios = require('axios');
const { app } = require('@azure/functions');

app.timer('CallReminderEndpoint', {
    schedule: '0 1 0 * * *', // This cron expression runs the function every day at midnight UTC.
    // The function handler that will be executed on the timer trigger.
    handler: async (myTimer, context) => {
        const timeStamp = new Date().toISOString();
        context.log('Timer trigger function started at:', timeStamp);
        
        const apiUrl = "https://sah.glozic.com/member/endpoint/request-document-reminder";
        const payload = {
            "dayInterval": 3
        };
        const headers = {
            'Authorization': `Bearer zKdgEXE2jIAKCHDnvz2chxrAduwW8dIveSliHrA2`
        };

        try {
            // Make the GET request to the specified API URL.
            const response = await axios.post(apiUrl, payload, { headers: headers });
            
            // Log a success message and the API response data.
            context.log('Successfully called the API endpoint.');
            context.log('Response Status:', response.status);
            context.log('Response Data:', response.data);
            
        } catch (error) {
            // Log an error message if the API call fails.
            context.log.error('Failed to call the API endpoint.');
            
            // Check if the error has a response and log the status and data if available.
            if (error.response) {
                context.log.error('API responded with a status code:', error.response.status);
                context.log.error('API response data:', error.response.data);
            } else {
                context.log.error('Error message:', error.message);
            }
        }
        context.log('Timer trigger function finished.');
    }
});
