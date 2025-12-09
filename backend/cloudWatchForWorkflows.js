import AWS from "aws-sdk";
// import { workflowLogCredentials } from "./environments/environment.js";

// Initialize CloudWatch only if credentials are available
let cloudwatchlogs = null;
let isCloudWatchEnabled = false;

try {
  // Use environment variables if available, otherwise fall back to hardcoded credentials
  const awsConfig = {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || workflowLogCredentials?.accessKeyId,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || workflowLogCredentials?.secretAccessKey,
    region: process.env.AWS_REGION || workflowLogCredentials?.region || 'us-east-1',
  };

  // Only initialize if credentials are present
  if (awsConfig.accessKeyId && awsConfig.secretAccessKey) {
    cloudwatchlogs = new AWS.CloudWatchLogs(awsConfig);
    isCloudWatchEnabled = true;
  } else {
    console.warn('CloudWatch logging disabled: AWS credentials not found');
  }
} catch (error) {
  console.warn('CloudWatch logging disabled due to configuration error:', error.message);
}

const logGroupName = "workflow_logs";

const workflowLogToCloudWatchLogs = async (logStreamName, messageObj) => {
  // If CloudWatch is not enabled, just log to console and return
  if (!isCloudWatchEnabled) {
    console.log(`[${logStreamName}]`, JSON.stringify(messageObj, null, 2));
    return;
  }

  const logParams = {
    logGroupName,
    logStreamName,
    logEvents: [
      {
        message: JSON.stringify(messageObj),
        timestamp: new Date().getTime(),
      },
    ],
  };

  try {
    await putLogs(logParams);
  } catch (error) {
    // Silently fail and log to console instead
    console.error(`CloudWatch logging failed for [${logStreamName}]:`, error.message);
    console.log(`[${logStreamName}]`, JSON.stringify(messageObj, null, 2));
  }
};

const putLogs = (logParams) => {
  return new Promise((resolve, reject) => {
    cloudwatchlogs?.putLogEvents(logParams, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
};

export default workflowLogToCloudWatchLogs;
