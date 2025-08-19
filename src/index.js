const { app } = require('@azure/functions');

// Import the function you created. This will automatically
// register the 'CallReminderEndpoint' timer trigger.
require('./functions/CallReminderEndpoint');
