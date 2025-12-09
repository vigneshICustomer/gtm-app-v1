import csvIcon from "../assets/images/csvIcon.png";
import postgresIcon from "../assets/images/postgres.png";
import bigqueryIcon from "../assets/images/bigQueryIcon.png";
import klaviyoIcon from "../assets/images/klaviyoIcon.png";
import salesforceIcon from "../assets/images/salesforceImg.png";
import hubspotIcon from "../assets/images/hubspotIcon.webp";
import awsIcon from "../assets/images/awsIcon.png";
import gcpIcon from "../assets/images/gcpIcon.png";
import shopifyIcon from "../assets/images/shopifyIcon.png";
import snowflakeIcon from "../assets/images/snowflakeIcon.png";
import mysqlIcon from "../assets/images/mysqlIcon.png";
import segmentIcon from "../assets/images/segmentIcon.png";

const recipeCategories = [
  "Churn Scores",
  "High Spenders",
  "Lead Scores",
  "Likely Buyers",
  "Persona Assignments",
  "Repeat Purchasers",
];

const recipeDestinations = [
  { icon: csvIcon, destination: "CSV" },
  { icon: klaviyoIcon, destination: "Klaviyo" },
  { icon: hubspotIcon, destination: "Hubspot" },
  { icon: awsIcon, destination: "AWS" },
  { icon: gcpIcon, destination: "GCP" },
  { icon: shopifyIcon, destination: "Shopify" },
  { icon: snowflakeIcon, destination: "Snowflake" },
  // { icon: postgresIcon, destination: "RDS (Postgres)" },
  // { icon: bigqueryIcon, destination: "BigQuery" },
  { icon: mysqlIcon, destination: "MySQL" },
  { icon: segmentIcon, destination: "Segment" },
  { icon: salesforceIcon, destination: "Salesforce" },
];

const getHeader = (text) => {
  return text
    ?.replace(/_/g, " ")
    ?.replace(/\b\w/g, (char) => char?.toUpperCase())
    ?.replace(/\b\Csv/i, "CSV")
    ?.replace(/\b\Aws/i, "AWS")
    ?.replace(/\b\gcp/i, "GCP")
    ?.replace(/\b\Mysql/i, "MySQL")
    ?.replace(/\b\In/i, "in");
};

export { recipeCategories, recipeDestinations, getHeader };
