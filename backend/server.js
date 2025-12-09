import express from 'express';
import bodyParser from 'body-parser';
import multer from 'multer';
import cors from 'cors';
import environments, { allowed_origins } from './environments/environment.js';
import icpRoutes from './routes/icp.js';
import getASampleRoutes from './routes/get_a_sample.js';
import usersRoutes from './routes/users.js';
import dashboardRoutes from './routes/dashboard.js';
import generateListRoutes from './routes/generateList.js';
import slackIntegrationRoutes from './routes/slackIntegration.js';
import automateListRoutes from './routes/automateList.js';
import googleAPIRoutes from './routes/googleAPI.js';
import ceRoutes from './routes/ceRoutes.js';
import freemiumRoutes from './routes/freemiumRoutes.js';
import insuranceRoutes from './routes/insurance.js';
import diamondRoutes from './routes/diamond.js';
import sslRedirect from 'express-sslify';
import settingRoutes from './routes/settings.js';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import integrationRoutes from './routes/integration.js';
import waterfallRoutes from './routes/waterfall.js';
import enrichTemplateRoutes from './routes/enrichTemplateRoutes.js';
import filterRoutes from './routes/filter.js';
import {
  initiateOAuth,
  handleOAuthCallback,
  gSheetRedirectLeads,
  gSheetRedirectFreemium_v2,
  gCalendarRedirectPre,
  gCalendarRedirectFree,
  gSheetRedirectFreemium_zilla,
} from './routes/intOAuth.js';
import { handleGBQcode } from './controllers/gbq_controller.js';
import adminDashboardAPI from './routes/adminDashboardAPI.js';
import airbyteAPI from './routes/airbyteAPI.js';
import amariAPI from './routes/amariAPI.js';
import pandaNlpApi from './routes/pandaNlpAPI.js';
import aicRoutes from './routes/aic_routes.js';
import gtmJsRoutes from './routes/gtm_js_route.js';
import bioOracleAPI from './routes/bioOracleAPI.js';
import chatAPI from './routes/chatAPI.js';
import sendSlackAPI from './routes/sendSlackAPI.js';
import insightsRoutes from './routes/insightsRoutes.js'
import workpsaceRoutes from './routes/workspace.js';
import onboardingRoutes from './routes/onboarding.js';
import planRoutes from './routes/plans.js';
import authRoutes from './routes/auth.js';
import progRoutes from './routes/prog.js';
import audienceRoutes from './routes/audience.js'
import segmentRoutes from './routes/segment_routes.js'
import modelRoutes from './routes/model.js'
import eventTrackingRoutes from './routes/event_tracking.js'
import accLockRoutes from './routes/accountLocking.js'
import sessionRoutes from './routes/session_persist.js'
// import dbtExtensionRoutes from './routes/dbt_extension_routes.js'

import http from 'http';
import { Server } from 'socket.io';
import { errorConverter, errorHandler } from './middlewares/error.js';
import {checkAuthToken} from './middlewares/checkAuthToken.js';

import championTrackingRoutes from "./routes/championTracking.js"

import cron from 'node-cron';
import { processWorkflowRecords } from './services/workflow_service.js';
import workflowRoutes from './routes/workflow_routes.js';
import webhookRoutes from './routes/webhook_routes.js';

import { connection } from './connection/pg.js';
import "./instrument.js"
import { workflowsTableName } from './environments/environment.js';
import * as Sentry from '@sentry/node'
import { account_locking, users_table } from './environments/tableConfig.js';

// Initialize Express app
const app = express();
const upload = multer();

// Swagger configuration
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ICustomer platform APIs',
      version: '1.0.0',
    }
  },
  apis: ['./swagger/*.yaml']
}

const swaggerUiOptions = {
  swaggerOptions: {
    docExpansion: 'list',
    defaultModelsExpandDepth: -1,
    defaultModelExpandDepth: -1,
    displayRequestDuration: true,
    filter: true,
    showExtensions: true
  }
}

const specs = swaggerJsdoc(options);

const allowedOrigins = allowed_origins;

app.use(cors({
  origin: allowedOrigins,
  optionsSuccessStatus: 200,
}));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, swaggerUiOptions));

//middleware
app.use(function (req, res, next) {
  console.log("Request Method : " + req.method);
  var fullUrl = req.protocol + '://' + req.get('host') + req.originalUrl;
  console.log("Request URL : " + fullUrl);

  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  
  // Handle preflight OPTIONS requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next()
})

// app.use(sslRedirect.HTTPS({ trustProtoHeader: true }));

app.use(bodyParser.json({ limit: '700mb' }));
app.use(bodyParser.urlencoded({ limit: '700mb', extended: true }));
app.use(upload.none());
app.use(express.static('public'));

// Calling ALL the routes 
app.use('/icp', icpRoutes);
app.use('/getasample', getASampleRoutes);
app.use('/users', usersRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/settings', checkAuthToken, settingRoutes);
app.use('/generateList', generateListRoutes)
app.use('/slackIntegration', slackIntegrationRoutes)
app.use('/automateList', automateListRoutes);
app.use('/chromeExtension', ceRoutes);
app.use('/freemium', freemiumRoutes);
app.use('/googleAPI', googleAPIRoutes);
app.use('/integration', integrationRoutes);
app.use('/insuranceRoutes', insuranceRoutes);
app.use('/diamond', diamondRoutes);
app.use('/adminDashboardAPI', adminDashboardAPI);
app.use('/airbyteAPI', airbyteAPI);
app.use('/amariAPI', amariAPI);
app.use('/sendSlackAPI', sendSlackAPI);
app.use('/pandaNlpAPI', pandaNlpApi);
app.use('/aic', aicRoutes)
app.use('/gtm', gtmJsRoutes)
app.use('/filter', filterRoutes);
app.get('/oauth/login', initiateOAuth);
app.get('/oauth/callback', handleOAuthCallback);
app.get('/gSheetRedirectLeads', gSheetRedirectLeads);
app.get('/gSheetRedirectFreemium_v2', gSheetRedirectFreemium_v2);
app.get('/gCalendarRedirectPre', gCalendarRedirectPre);
app.get('/gCalendarRedirectFree', gCalendarRedirectFree);
app.get('/gSheetRedirectFreemium_zilla', gSheetRedirectFreemium_zilla)
app.get('/integration/handleGBQcode', handleGBQcode)
app.use('/bioOracleAPI', bioOracleAPI);
app.use('/chatAPI', chatAPI);
app.use('/insightsRoutes', insightsRoutes);
app.use('/waterfall', waterfallRoutes);
app.use('/plans', planRoutes);
app.use('/onboarding', onboardingRoutes);
app.use('/auth', checkAuthToken, authRoutes);
app.use('/workspace', checkAuthToken, workpsaceRoutes);
app.use('/workspace2', workpsaceRoutes);
app.use('/prog', progRoutes)
app.use('/audience', audienceRoutes)
app.use('/segment', segmentRoutes)
app.use('/champion', championTrackingRoutes)
app.use('/workflows', checkAuthToken, workflowRoutes);
app.use('/webhook', webhookRoutes);
app.use('/models', modelRoutes)
app.use('/enrichTemplate', enrichTemplateRoutes)
app.use('/eventTracking', eventTrackingRoutes)
app.use('/acc-lock', accLockRoutes)
app.use('/session', sessionRoutes)
// app.use('/dbtExtension', dbtExtensionRoutes)

app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

Sentry.setupExpressErrorHandler(app);

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

// Create HTTP server
const server = http.createServer(app);

// Set up Socket.IO
const io = new Server(server, {
  cors: {
    origin: "*", // Adjust this as per your needs
    methods: ["GET", "POST"]
  }
});

let userSockets = {};

io.on("connection", (socket) => {
  console.log('a user connected');

  socket.on('joinRoom', (userId) => {
    userSockets[userId] = socket.id;
    socket.join(userId);
    console.log(`User with ID ${userId} joined room ${userId}`);
  });

  socket.on("disconnect", () => {
    console.log("user disconnected");
    for (let userId in userSockets) {
      if (userSockets[userId] === socket.id) {
        // delete userSockets[userId];
        break;
      }
    }
  });
});

// Export the io instance and userSockets object
export { io, userSockets };

async function checkAndExecuteWorkflows() {
  try {
    const { rows: workflows } = await connection.query(`
      SELECT * FROM ${workflowsTableName}
      WHERE is_active = true
      AND (
          (last_execution_time IS NULL AND current_status = 'initialized')
          OR
          CASE schedule_config->>'type'
              WHEN 'interval' THEN
                  EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - last_execution_time)) >= 
                  (schedule_config->>'interval_value')::int * 
                  CASE schedule_config->>'interval_unit'
                      WHEN 'minutes' THEN 60
                      WHEN 'hours' THEN 3600
                      WHEN 'days' THEN 86400
                      WHEN 'weeks' THEN 604800
                      WHEN 'months' THEN 2592000
                  END
              WHEN 'daily' THEN
                  EXTRACT(DOW FROM CURRENT_TIMESTAMP) = ANY(SELECT jsonb_array_elements_text(schedule_config->'days_of_week')::int)
                  AND EXTRACT(HOUR FROM CURRENT_TIMESTAMP) = (schedule_config->>'hour')::int
                  AND EXTRACT(MINUTE FROM CURRENT_TIMESTAMP) = (schedule_config->>'minute')::int
                  AND (
                      last_execution_time IS NULL 
                      OR EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - last_execution_time)) >= 60
                  )
              WHEN 'monthly' THEN
                  EXTRACT(DAY FROM CURRENT_TIMESTAMP) = (schedule_config->>'day_of_month')::int
                  AND EXTRACT(HOUR FROM CURRENT_TIMESTAMP) = (schedule_config->>'hour')::int
                  AND EXTRACT(MINUTE FROM CURRENT_TIMESTAMP) = (schedule_config->>'minute')::int
                  AND (
                      last_execution_time IS NULL 
                      OR EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - last_execution_time)) >= 60
                  )
              WHEN 'weekly' THEN
                  EXTRACT(DOW FROM CURRENT_TIMESTAMP) = (schedule_config->>'day_of_week')::int
                  AND EXTRACT(HOUR FROM CURRENT_TIMESTAMP) = (schedule_config->>'hour')::int
                  AND EXTRACT(MINUTE FROM CURRENT_TIMESTAMP) = (schedule_config->>'minute')::int
                  AND (
                      last_execution_time IS NULL 
                      OR EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - last_execution_time)) >= 60
                  )
          END
      )
    `);

    await Promise.all(
      workflows.map(async (workflow) => {
        try {
          // console.log("Inside Promise All")
          await processWorkflowRecords(workflow);
        } catch (error) {
          console.error(`Error processing workflow ${workflow.id}:`, error);
        }
      })
    );
  } catch (error) {
    console.error('Error checking workflows:', error);
  }
}

// Run every 10 seconds
cron.schedule('*/10 * * * * *', async () => {
  try {
    // console.log("Running Cron Job")
    await checkAndExecuteWorkflows();
  } catch (error) {
    console.error('Error in cron job:', error);
  }
});

// Cron job to run every day at midnight to check for existing account locking IPs
cron.schedule('0 0 * * *', async () => {
  console.log('Running cron job to delete records older than 24 hours');

  try {
    const query = `
      DELETE FROM ${account_locking.schemaTableName}
      WHERE ${account_locking.timestamp} < NOW() - INTERVAL '1 day'
    `;
    
    connection.query(query, [], (error, results) => {
      if (error) {
        console.error(error)
      } else {
        console.log(`${results?.rowCount} rows deleted!`)
      }
    })
  } catch (err) {
    console.error('Error deleting records:', err.stack);
  }
});

cron.schedule('0 1 * * *', async () => {
  console.log('Running cron job to update requests_made older than 24 hours');

  try {
    const query = `
      UPDATE ${users_table.schemaTableName}
      SET ${users_table.requests_made} = 0
    `;
    
    connection.query(query, [], (error, _results) => {
      if (error) {
        console.error(error)
      } else {
        console.log(`Records updated!`)
      }
    })
  } catch (err) {
    console.error('Error updating records:', err.stack);
  }
});

// Start server
const PORT = process.env.PORT || 3004;
server.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
