import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from "react-router-dom";
import { RecoilRoot } from 'recoil'
import { registerLicense } from '@syncfusion/ej2-base'
import * as Sentry from "@sentry/react";

{import.meta.env.NODE_ENV == 'prod' 
  && 
  Sentry.init({
  dsn: "https://982ef4c5f1e5cfed9547005fdc775dc3@o4507980110692352.ingest.us.sentry.io/4507983826518016",
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  // Tracing
  tracesSampleRate: 1.0, //  Capture 100% of the transactions
  // Set 'tracePropagationTargets' to control for which URLs distributed tracing should be enabled
  tracePropagationTargets: ["localhost", /^https:\/\/yourserver\.io\/api/],
  // Session Replay
  replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
  replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
});}

registerLicense('Ngo9BigBOggjHTQxAR8/V1NDaF5cWWtCf1FpRmJGdld5fUVHYVZUTXxaS00DNHVRdkdnWXZccHRTQmVfUUN/V0A=')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <RecoilRoot>
        <App />
        {/* <button onClick={() => methodDoesNotExist()}>Break the world</button>; */}
      </RecoilRoot>
    </BrowserRouter>
  </React.StrictMode>
);
