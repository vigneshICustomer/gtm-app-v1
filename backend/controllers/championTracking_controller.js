import axios from "axios";
import { connection } from "../connection/pg.js";

const getPicklistValues = async (req, res) => {
  let { email, organization_domain } = req.user;
  const { object } = req.body;
  console.log(req.user)

  if (organization_domain ===  "reltio.com" || "zillasecurity.com" || organization_domain === "icustomer.ai" || organization_domain === "b2c.com") {
    email = 'ravi@icustomer.ai'
  }
  try {
    const config = {
      method: "POST",
      url: `https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-object-column-label`,
      params: {
        email,
        object,
      },
      headers: {
        accept: "application/json",
        token: "Vr7pXhLbR6wA3yZuQ2eF",
        "Content-Type": "application/json",
      },
      timeout: 30000,
    };
    const response = await axios.request(config);
    // let mappedData;
    // if (response?.data) {
      // const filteredData = response?.data?.filter(
      //   (item) => item?.options && item?.options?.length > 0
      // );
      // const seenValues = {}; // Object to track seen values for uniqueness

      // mappedData = filteredData
      //   ?.flatMap((item) => item?.options)
      //   ?.reduce((acc, it) => {
      //     const value = it?.value?.toLowerCase()?.trim();

      //     // Check if the value is invalid (boolean-like strings, '0', '1', or any number)
      //     const isInvalidValue =
      //       ["true", "false", "yes", "no", "old"].includes(value) ||
      //       !isNaN(Number(value));

      //     // If the value is valid and not already seen, add it to the accumulator
      //     if (!isInvalidValue && !seenValues[value]) {
      //       seenValues[value] = true; // Mark this value as seen
      //       acc.push(it); // Add the current {label, value} object to the result array
      //     }

      //     return acc; // Return the accumulated array
      //   }, []);

      // console.log(mappedData);
    // }

    res.status(200).json({ responseData: response?.data });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      error: error,
      message: "Server down, please try after sometime",
    });
  }
};

const checkAccountExists = async (req, res) => {
  const { email, account } = req.body;
  try {
    const config = {
      method: "POST",
      url: "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-query",
      params: {
        email,
        query: `select name from account where name like '%${account}%' limit 5`,
      },
      headers: {
        accept: "application/json",
        token: "Vr7pXhLbR6wA3yZuQ2eF",
        "Content-Type": "application/json",
      },
      timeout: 30000,
    };
    const response = await axios.request(config);
    if (response?.data) {
      console.log(response?.data);
    }
    res.status(200).json({ responseData: response?.data });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      error,
      message: "Server down, please try after some time",
    });
  }
};

const createTempTable  = async (req, res) => {
  const { object, email } = req.body

  // Get the current timestamp
  const currentDate = new Date();

  // Format the date and time
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
  const day = String(currentDate.getDate()).padStart(2, '0');
  const hours = String(currentDate.getHours()).padStart(2, '0');
  const minutes = String(currentDate.getMinutes()).padStart(2, '0');
  const seconds = String(currentDate.getSeconds()).padStart(2, '0');

  // Construct the formatted timestamp
  const formattedTimestamp = `${year}${month}${day}${hours}${minutes}${seconds}`; // Example: YYYYMMDDHHMMSS

  let query
  const tableName = `webhook_response.${email}_${object}_${formattedTimestamp}`
  if (object === "account") {
    query = `
              CREATE TABLE ${tableName} (
                account_url TEXT,
                account_phone TEXT,
                account_name TEXT,
                account_industry TEXT,
                account_addressstreet TEXT,
                account_addressstate TEXT,
                account_addresszip TEXT,
                account_country TEXT,
                account_addresscity TEXT
              )
            `
  } else {
    query = `
              CREATE TABLE ${tableName} (
                salutation TEXT,
                first_name TEXT,
                last_name TEXT,
                job_title TEXT,
                job_level TEXT,
                email TEXT,
                phone TEXT,
                account_id TEXT
              )
            `
  }
  connection.query(query, [], (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Creating Table" })
    } else {
      console.log(tableName)
      res.send(tableName)
    }
  })
}

const insertIntoTempTable = async (req, res) => {
  const { 
    tableName,
    object,

    salutation,
    first_name,
    last_name,
    job_title,
    job_level,
    email,
    phone,
    account_id,

    account_url,
    account_phone,
    account_name,
    account_industry,
    account_addressstreet,
    account_addressstate,
    account_addresszip,
    account_country,
    account_addresscity
  } = req.body;

  console.log(salutation,
    first_name,
    last_name,
    job_title,
    job_level,
    email,
    phone,
    account_id,)
  
  console.log("-----------")

  console.log(account_url,
    account_phone,
    account_name,
    account_industry,
    account_addressstreet,
    account_addressstate,
    account_addresszip,
    account_country,
    account_addresscity)

  let columnNames, columnValues
  if (object === "contact") {
    columnNames = 'salutation, first_name, last_name, job_title, job_level, email, phone, account_id'
    columnValues = [
      salutation,
      first_name,
      last_name,
      job_title,
      job_level,
      email,
      phone,
      account_id
    ]
  } else {
    columnNames = 'account_url, account_phone, account_name, account_industry, account_addressstreet, account_addressstate, account_addresszip, account_country, account_addresscity'
    columnValues = [
      account_url,
      account_phone,
      account_name,
      account_industry,
      account_addressstreet,
      account_addressstate,
      account_addresszip,
      account_country,
      account_addresscity
    ]
  }

  const query = `
    INSERT INTO ${tableName}
    (${columnNames})
    VALUES
    (${columnValues?.map((_, idx) => `$${idx+1}`)?.join(", ")})
  `

  connection.query(query, columnValues, (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Inserting into Temp Table" })
    } else {
      console.log(results?.rows)
      res.send(`Table: ${tableName} Created & Values Inserted`)
    }
  })
}

const sfPush = async (req, res) => {
  const { email, object, tableName } = req.body;
  try {
    let fieldMap
    if (object === "account") {
      fieldMap = {
        "account_url": "Website",
        "account_phone": "Phone",
        "account_name": "Name",
        "account_industry": "Industry",
        "account_addressstreet": "BillingStreet",
        "account_addressstate": "BillingState",
        "account_addresszip": "BillingPostalCode",
        "account_country": "BillingCountry",
        "account_addresscity": "BillingCity"
      }
    } else {
      fieldMap = {
        "salutation": "Salutation",
        "first_name": "FirstName",
        "last_name": "LastName",
        "job_title": "Title",
        "job_level": "Level__c",
        "email": "Email",
        "phone": "Phone",
        "account_id": "AccountId"
      }
    }
    const config = {
      method: "POST",
      url: "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-push",
      data: {
        "user_email": email,
        "salesforce_object": object,
        "source_schema": "webhook_response",
        "source_table": tableName,
        "fields_map": fieldMap
      },
      headers: {
        accept: "application/json",
        token: "Vr7pXhLbR6wA3yZuQ2eF",
        "Content-Type": "application/json",
      },
    };
    const response = await axios.request(config);
    if (response?.data) {
      console.log(response?.data);
    }
    res.status(200).json({ responseData: response?.data });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      error,
      message: "Server down, please try after some time",
    });
  }
}

const dropCreatedTable = async (req, res) => {
  const { tableName } = req.body;
  const query = `DROP TABLE ${tableName} CASCADE`
  connection.query(query, [], (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Dropping Table" })
    } else {
      console.log(results?.rows)
      res.send(results?.rows)
    }
  })
}

export { getPicklistValues, checkAccountExists, createTempTable, insertIntoTempTable, sfPush, dropCreatedTable };
