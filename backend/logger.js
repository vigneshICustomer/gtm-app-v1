import { createLogger, transports, format } from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

const { combine, timestamp, printf } = format;

const logFormat = printf(({ timestamp, message }) => {
  return `${timestamp} ${message}`;
});

const currentDate = new Date().toISOString().slice(0, 10);
const logFilePath = `logs/production-${currentDate}.log`;

const logger = createLogger({
  format: combine(
    timestamp(),
    logFormat
  ),
  transports: [
    new transports.Console(), // Log to console
    new DailyRotateFile({
      filename: logFilePath,
      datePattern: 'YYYY-MM-DD', // Rotate logs daily
      maxSize: '20m', // Limit log file size (optional)
      maxFiles: '7d' // Retain logs for 14 days (optional)
    })
  ]
});

// Create a function to log messages
export const logToConsoleAndFile = (message) => {
  console.log(message); // Log to console as well
  logger.info(message); // Log to the file
};
