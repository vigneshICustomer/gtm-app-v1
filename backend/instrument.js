import * as Sentry from '@sentry/node'
import { nodeProfilingIntegration } from '@sentry/profiling-node';
import environment from './environments/environment.js';

// Only initialize Sentry in production environment
if (environment.ENV === 'PROD') {
    Sentry.init({
        dsn: "https://26948c83962796c923d20deebfecebcc@o4507980110692352.ingest.us.sentry.io/4507983774613504",
        integrations: [
            nodeProfilingIntegration(),
        ],
        // Tracing
        tracesSampleRate: 1.0, //  Capture 100% of the transactions
    
        // Set sampling rate for profiling - this is relative to tracesSampleRate
        profilesSampleRate: 1.0,
    });
    console.log('Sentry initialized in production mode');
} else {
    console.log('Sentry initialization skipped in development mode');
}
