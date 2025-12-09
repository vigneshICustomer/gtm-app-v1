import express from "express";
import {connection} from "../connection/pg.js";
import moment from 'moment';
import { Configuration, OpenAIApi } from 'openai';
const router = express.Router();
import { createObjectCsvWriter } from 'csv-writer';
const createCsvWriter = createObjectCsvWriter;
import axios from 'axios';
import { chat_table, log_table, chat_details_table } from "../environments/tableConfig.js";
import { logToConsoleAndFile } from '../logger.js';
// import request from 'request';


const validateQuery = (keyword, query) => {
  return query.includes(keyword) ? query.replace(keyword, ' '+keyword+' ') : query;
}

function audit(data){
  console.log('-----------------------');
  console.table(data);
  console.log('-----------------------');
  const query =`INSERT INTO ${log_table.schemaTableName} (${log_table.user_id}, ${log_table.chat_details_id}, ${log_table.user_question}, ${log_table.openai_answer}, ${log_table.sql_query}) VALUES ($1, $2, $3, $4, $5)`
  connection.query(query, [data.user_id, data.chat_id, data.user_question, data.openai_answer, data.resultQuery], (error, results) => {
    if(error) throw error;
  })
}

const newFields = [
  {
    name: 'ic_contactid',
    columnID: 63,
  },
  {
    name: 'salutation',
    columnID: 64,
  },
  {
    name: 'first_name',
    columnID: 65,
  },
  {
    name: 'last_name',
    columnID: 66,
  },
  {
    name: 'job_title',
    columnID: 67,
  },
  {
    name: 'job_function',
    columnID: 68,
  },
  {
    name: 'job_level',
    columnID: 69,
  },
  {
    name: 'email',
    columnID: 70, 
  },
  {
    name: 'phone',
    columnID: 71,
  },
  {
    name: 'linkedin_url',
    columnID: 72,
  },
  {
    name: 'buying_grouptag',
    columnID: 73,
  },
  {
    name: 'feedback',
    columnID: 74,
  },
];

export const getRecordsForUser = async (req, res) => {
  var { url, domain } = req.body;
  const lastDotIndex = domain.lastIndexOf('.');
  const organizationName = lastDotIndex !== -1 ? domain.slice(0, lastDotIndex) : domain;  
  // const keyWords = [
  //   'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'AND', 'OR',
  // 'LIMIT', 'OFFSET', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN'
  // ];
  // keyWords.forEach((keyword) => {
  //   url = validateQuery(keyword, url)
  // })
  try {
    let decodedQuery = decodeURIComponent(url);
    // decodedQuery = decodedQuery.replaceAll('account_country_name', 'account_country')
    // decodedQuery = decodedQuery.replaceAll("LIKE '%Salesforce CRM, Hubspot, Marketo, Pardot%'", "LIKE ANY (ARRAY['%Salesforce CRM%', '%Hubspot%', '%Marketo%', '%Pardot%'])")
    console.log(decodedQuery)
    logToConsoleAndFile(decodedQuery);
    connection.query(decodedQuery, function (error, results) {
      // Exception Handled for invalid query
      if (error) {
        res.send({ status: 'error', message: 'Your request is not well defined. Please provide more context', error: error})
      } else {
        console.log("=============Results length=================");
        console.log(results.rows.length)

        // Exception Handled for empty results for an query
        if(results.rows.length <= 0){
          res.send({ status: 'error', message: 'There are no records for your search at the moment. Please try again later.'})
        } else{
          const formattedDate = moment().format('MMDDYY');
          const filePath = `public/storage/`;
          // const fileName = `${moment().format('x')}.csv`;
          const fileName = `icustomer_${organizationName}${formattedDate}.csv`;

          results.fields.push(...newFields);

          const filteredFieldArray = results.fields.filter(item => item.name !== 'total_count');
          console.log(filteredFieldArray)

          for (const obj of results.rows) {
            for (const field of newFields) {
              if(field.name != "feedback"){
                obj[field.name] = 'Paid version required';
              }
              else{
                obj[field.name] = 'User Level Input';
              }
            }
          }

          const csvWriter = createCsvWriter({
            path: filePath+fileName,
            header: filteredFieldArray.map(field => ({ id: field.name.replace(/\r/g, ''), title: field.name.replace(/\r/g, '') }))
          });
          
          const total = results.rows[0].total_count;
        
          const records = results.rows.map(row => {
            const record = {};
            for (const [key, value] of Object.entries(row)) {
              if(key !== 'total_count') {
                if (value === null){
                  record[key] = "Paid version required"
                }
                else if(typeof value === 'object' && value != null){
                  record[key] = JSON.stringify(value)
                }
                else{
                  record[key] = value ? value.toString().replace(/\r/g, '') : value;
                }
              }
            }
            record['feedback'] = "For user level Input";
            return record;
          });

          console.log(records);

          const preview=[];
          for(let i=0;i<5;i++){
            preview.push({
              id: i,
              company:records[i].account_name,
              url:records[i].account_url,
              country:records[i].account_country,
              industry:records[i].account_industry,
              code:records[i].account_gicscode,
            });
          }


          const rowCount = Object.keys(records).length;
          console.log(`Number of rows: ${rowCount}`);
          const row = records[0];
          const keyValues = Object.entries(row);
          console.log(`Number of keys in row object: ${keyValues.length}`);
    
          csvWriter.writeRecords(records)
          .then(() => {
            res.send({ file: fileName, recordsCount: keyValues.length, preview: preview, totalRecords: total, query: decodedQuery });
            console.log('CSV file URL sent successfully');
          })
          .catch((error) => {
            console.log(error);
            res.status(500).send('Error generating CSV file');
          });
        }
      }
    });
  } catch (err) {
    res.status(400).send('Invalid SQL query', err);
  }
}

export const downloadRecords = async (req, res) => {
    const fileName = req.query.fileName;
    const filePath = `public/storage/${fileName}`;
    res.download(filePath, fileName, function(err){
      if (err) {
        console.log(err);
        res.status(404).send('File not found');
      } else {
        console.log('File downloaded successfully');
      }
    });
}

export const createNewChat = async (req, res) => {
    console.log(req)
    const { chat_name, user_id, is_deleted } = req.body;
    const query = `INSERT INTO ${chat_table.schemaTableName} (${chat_table.chat_name}, ${chat_table.user_id}, ${chat_table.is_deleted}) VALUES ($1,$2,$3) RETURNING ${chat_table.id}`
    connection.query(query, [chat_name, user_id, is_deleted], (error, results, fields) => {
        if(error) throw error;
        res.send({ message: 'succes', data: results.rows[0]});
    })
}

export const updateChatName = async (req, res) => {
    const { id, question } = req.body;
    const query = `UPDATE ${chat_table.schemaTableName} SET ${chat_table.chat_name} = $1 WHERE ${chat_table.id} =$2`
    connection.query(query, [question, id], (error, results) => {
        if(error){
        console.log(error);
        res.send({ status: 'error', message: 'Unable to update chat name.'})
        }

        if(results){
        console.log(results);
        res.send({ status: 'success', message: 'Chat name updated successfully'})
        }
    })
}

const messageData = [
  {
  id: 1,
  content: "Find accounts in banking industry within united states",
  google: 4844,
  linkedIn: 45000,
  },
  {
    id: 2,
    content: "Find accounts in IT industry within India, Singapore, Malaysia",
    google: 170000,
    linkedIn: 100000
  },
  {
    id: 3,
    content: "Companies that use salesforce using hubspot/marketo/pardot",
    google: 150000,
    linkedIn: 480000
  },
  {
    id: 4,
    content: "Show me mid and enterprise accounts that use shopify or commerce cloud or magento",
    google: 85000,
    linkedIn: 18500
  },
]

export const saveQA = async (req, res) => {
    const { user_id, chat_id, user_question, openai_answer, resultQuery, previewData, data_count, total_records } = req.body;
    audit({
      user_id: user_id,
      chat_id: chat_id,
      user_question: user_question,
      openai_answer: openai_answer,
      resultQuery: resultQuery,
      total_records: total_records
    });
    const foundMessage = messageData.find((message) => message.content === user_question)
    const gRecords = foundMessage?.google || 0;
    const lRecords = foundMessage?.linkedIn || 0;
    const query = `INSERT INTO ${chat_details_table.schemaTableName} (${chat_details_table.user_id}, ${chat_details_table.chat_id}, ${chat_details_table.user_question}, ${chat_details_table.openai_answer}, ${chat_details_table.preview_data}, ${chat_details_table.data_count}, ${chat_details_table.total_records}, ${chat_details_table.google_records}, ${chat_details_table.linkedin_records}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${chat_details_table.id}`;
    connection.query(query, [user_id, chat_id, user_question, openai_answer, previewData, data_count, total_records, gRecords, lRecords], (error, results, fields) => {
        if(error) throw error;
        res.send({ message: 'succes', data: results.rows[0]});
    })
}

export const getChatConversation = async (req, res) => {
    const user_id = req.params.user_id;
    const chat_id = req.params.chat_id;
    const query = `SELECT * FROM ${chat_details_table.schemaTableName} WHERE ${chat_details_table.user_id}=$1 AND ${chat_details_table.chat_id}=$2`;
    connection.query(query,[user_id, chat_id], function (error, results, fields) {
        if (error) throw error;
        console.log(results);
        res.send(results.rows);
    });
}

export const getChats = async (req, res) => {
    const id = req.params.id;
    const query = `SELECT * FROM ${chat_table.schemaTableName} WHERE ${chat_table.user_id} = $1 AND ${chat_table.is_deleted} =$2`
    connection.query(query,[id, 0], function (error, results, fields) {
    if (error) throw error;
    console.log(results);
    res.send(results.rows);
    });
}

export const deleteChat = async (req, res) => {
    const chat_id = req.body;
    console.log(chat_id.chat_id);
    const query = `UPDATE ${chat_table.schemaTableName} SET ${chat_table.is_deleted} =$1 WHERE ${chat_table.id} =$2`
    connection.query(query, [1, chat_id.chat_id], (error, results) => {
        if (error) {
        console.log(error);
        res.status(500).json({ message: 'Error updating data' });
        } 
        
        if (results) {
        console.log(results);
        res.status(200).json({ status: 'success', message: 'Chat Deleted successfully' });
        }
    });
}

export const getRecords = async (req, res) => {
    const { question } = req.body;
    
    // =======================================================
    // OLD CODE with OpenAI API call directly from the server
    // =======================================================
    
    // const configuration = new Configuration({
    //   apiKey: environment.OPENAI_API_KEY,
    // });
    // const openai = new OpenAIApi(configuration);
    // const prePrompt = `### Postgres SQL tables, with their properties:\n#\n# sfdc.explore_audience1(wb_account_id, account_sfdc_id, account_sfdc_name, account_name, account_url, account_address_street, account_address_city, account_address_state, account_address_zip_code, account_sfdc_country_name, account_country_name, account_continent_name, account_country_code, account_continent_code, account_industry, account_subindustry, account_gics_code, account_employees, account_size, account_linkedin_id, account_phone, account_revenue, wb_account_fit_score, wb_contact_fit_score, account_feedback, account_feedback_reason, contact_feedback, DUNS_NUMBER, PARENT_DUNS, SIC_CODE, NAICS_CODE, ULTIMAPARENT, PARENT, Industry, Industry_Keywords, Generic_email, IS_E_Commerce, Is_Community_event_press release, Is_Certification_Training, Linkedin_followers, instagram, instagram_followers, facebook, Facebook_followers, twitter, Is_Demo_Trial_Offer, is_pricing, abm_code, global_du_it, regional_du_it, country_du_itmarketing, global_du_marketing, regional_du_marketing, country_du_marketing, global_du_sales, regional_du_sales, country_du_sales, global_du_engg, regional_du_engg, country_du_engg, global_du_finance, regional_du_finance, country_du_finance, global_du_admin, regional_du_admin, country_du_admin, global_du_analytics, regional_du_analytics, country_du_analytics, company_types, intent, FIT_Score_of_Company, FIT_Score_of_Contact, created_at, updated_at)\n#\n### ${question}\nSELECT`;
    // let object = {
    //   model: "text-davinci-003",
    //   temperature: 0,
    //   max_tokens: 150,
    //   top_p: 1.0,
    //   frequency_penalty: 0.0,
    //   presence_penalty: 0.0,
    //   stop: ["#", ";"],
    //   prompt: prePrompt,
    // };
    // const response = await openai.createCompletion(object)
    // .then(resp => {
    //   if(resp.status === 200) {
    //     let gptQuery = resp.data.choices[0].text.includes(' LIMIT 10') ? resp.data.choices[0].text : resp.data.choices[0].text+" LIMIT 10"
    //     let resultQuery = "SELECT"+gptQuery;
    //     const keyWords = [
    //       'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'AND', 'OR',
    //     'LIMIT', 'OFFSET', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN'
    //     ];
    //     keyWords.forEach((keyword) => {
    //       resultQuery = validateQuery(keyword, resultQuery)
    //     })
    //     console.log(resultQuery);

    //     res.send({ status: 'success', query: resultQuery})
    //   } else {
    //     res.send({ status: 'error', message: 'Server down, please try after sometime', data: resp.error.response.data.error.message })
    //   }
    // })
    // .catch(error => {
    //     if (error.response) {
    //       // return { error : error , status : error.response.status};
    //       res.send({ status: 'error', error: error, message: 'Server down, please try after sometime' });
    //     }
    // });
    // console.log(response);

    // =======================================================
    // NEW CODE with Inhouse API call
    // =======================================================
    let data = JSON.stringify({
      "statement": question
    });
    let config = {
      method: 'POST',
      url: 'https://6tbjiaikw5zoybdr2uihffwfxq0lrutd.lambda-url.us-east-1.on.aws/nlp-to-sql',
      headers: { 
        'Content-Type': 'application/json'
      },
      data : data
    };
    axios.request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      res.send({ status: 'success', query: response.data})
    })
    .catch((error) => {
      console.log(error?.response?.data);
      res.send({ status: 'error', error: error, message: 'Server down, please try after sometime' });
    });
}

export const searchFiltersResult = async (req, res) => {
  const { employee, country, revenue, industry, technology, signals, businessModel, domain } = req.body;
  // console.log(employee);
  // console.log(country);
  // console.log(revenue);
  // console.log(industry);
  // console.log(technology);
  // console.log(signals);
  // console.log(businessModel);
  // console.log(domain);

  const lastDotIndex = domain.lastIndexOf('.');
  const organizationName = lastDotIndex !== -1 ? domain.slice(0, lastDotIndex) : domain;
  
  const placeholders = [];
  const values = [];

  if (country !== undefined) {
    const countryPlaceholders = country.map((_, index) => `$${index + 1}`).join(',');
    placeholders.push(`account_country IN (${countryPlaceholders})`);
    values.push(...country);
  }

  if (employee !== undefined) {
    const employeePlaceholders = employee.map((_, index) => `$${index + (country?country.length:0) + 1}`).join(',');
    placeholders.push(`account_size IN (${employeePlaceholders})`);
    values.push(...employee);
  }

  if (revenue !== undefined) {
    const revenuePlaceholders = revenue.map((_, index) => `$${index + (country?country.length:0) + (employee?employee.length:0) + 1}`).join(',');
    placeholders.push(`account_revenue IN (${revenuePlaceholders})`);
    values.push(...revenue);
  }

  if (industry !== undefined) {
    const industryPlaceholders = industry.map((_, index) => `$${index + (country?country.length:0) + (employee?employee.length:0) + (revenue?revenue.length:0) + 1}`).join(',');
    placeholders.push(`account_subindustry IN (${industryPlaceholders})`);
    values.push(...industry);
  }

  if (businessModel !== undefined) {
    const businessModelPlaceholders = businessModel.map((_, index) => `$${index + (country?country.length:0) + (employee?employee.length:0) + (revenue?revenue.length:0) + (industry?industry.length:0) + 1}`).join(',');
    placeholders.push(`abm_code IN (${businessModelPlaceholders})`);
    values.push(...businessModel);
  }

  if (technology !== undefined) {
    const techFilter = technology.map(tech => `%${tech}%`);

  //  For OR condition
    placeholders.push(`technographic->>'technographic' LIKE ANY ($${values.length + 1})`);
    values.push(techFilter);

    // For AND condition
    // const techConditions = techFilter.map((_, index) => `technographic->>'technographic' LIKE $${values.length + index + 1}`);
    // const techQuery = techConditions.join(' AND ');
    // placeholders.push(`(${techQuery})`);
    // values.push(...techFilter);
  }

  if (signals !== undefined) {
    const signalFilter = signals.map(signal => `%${signal}%`);

  //  For OR condition
    placeholders.push(`companytag->>'company_type' LIKE ANY ($${values.length + 1})`);
    values.push(signalFilter);

    // For AND condition
    // const techConditions = techFilter.map((_, index) => `technographic->>'technographic' LIKE $${values.length + index + 1}`);
    // const techQuery = techConditions.join(' AND ');
    // placeholders.push(`(${techQuery})`);
    // values.push(...techFilter);
  }

  // if (signals !== undefined && signals.length > 0) {
  //   const signalConditions = signals.map(signal => `company_type->>'${signal}' = 'Yes'`);

  //   // For OR condition within Signals
  //   const signalQuery = signalConditions.join(' OR ');

  //   // For AND condition within Signals
  //   // const signalQuery = signalConditions.join(' AND ');

  //   placeholders.push(`(${signalQuery})`);
  // }
  
  // let query = 'SELECT * FROM sfdc.account';

  let subquery = `(SELECT COUNT(*) FROM sfdc.account`;
  if (placeholders.length > 0) {
    subquery += ` WHERE ${placeholders.join(' AND ')}`;
  }
  subquery += ')';

  let query = `SELECT ic_accountid, account_name, account_url, account_addressstreet, account_addresscity, account_addressstate, account_addresszip, account_country, account_continent, account_countrycode, account_continentcode, account_industry, account_subindustry, account_gicscode, account_size, account_phone, duns_number, parent_duns, sic_code, naics_code, abm_code, account_revenue, account_employees, companytag, technographic, web_traffic, parent_accountid, ultimate_parent, location_id, location_tag, account_linkedin, account_linkedinfollowers, account_twitter, account_twitterfollowers, account_fb, account_fbfollowers, account_insta, account_instafollowers, global_duit, regional_duit, global_dumarketing, regional_dumarketing, country_dumarketing, global_dusales, regional_dusales, country_dusales, global_duengg, regional_duengg, country_duengg, global_dufinance, regional_dufinance, country_dufinance, global_duadmin, regional_duadmin, country_duadmin, global_duanalytics, regional_duanalytics, country_duanalytics, account_desc, ${subquery} AS total_count FROM sfdc.account`;

  if (placeholders.length > 0) {
    query += ' WHERE ' + placeholders.join(' AND ');
  }

  console.log(query);
  console.log(values);

  query += ' LIMIT 10 ';
  
  // Execute the query with the values
  connection.query(query, values, function (error, results) {
    if (error) throw error;
    // console.log(results.rows);
    // res.send(results.rows);
    console.log(results.rows.length);
    if(results.rows.length > 0) {
      const formattedDate = moment().format('MMDDYY');
      const filePath = `public/storage/`;
      // const fileName = `${moment().format('x')}.csv`;
      const fileName = `icustomer_${organizationName}${formattedDate}.csv`;

      results.fields.push(...newFields);

      for (const obj of results.rows) {
        for (const field of newFields) {
          obj[field.name] = 'Paid version required';
        }
      }

      const filteredFieldArray = results.fields.filter(item => item.name !== 'total_count');
      console.log(filteredFieldArray)

      const csvWriter = createCsvWriter({
        path: filePath+fileName,
        header: filteredFieldArray.map(field => ({ id: field.name.replace(/\r/g, ''), title: field.name.replace(/\r/g, '') }))
      });

      const total = results?.rows[0]?.total_count;
    
      const records = results.rows.map(row => {
        const record = {};
        for (const [key, value] of Object.entries(row)) {
          if(key !== 'total_count') {
            if (value === null){
              record[key] = "Paid version required"
            }
            else if(typeof value === 'object' && value != null){
              record[key] = JSON.stringify(value)
            }
            else{
              record[key] = value ? value.toString().replace(/\r/g, '') : value;
            }
          }
        }
        record['feedback'] = "For user level Input";
        return record;
      });
      console.log(records);

      const rowCount = Object.keys(records).length;
      console.log(`Number of rows: ${rowCount}`);
      const row = records[0];
      const keyValues = Object.entries(row);
      console.log(`Number of keys in row object: ${keyValues.length}`);

      csvWriter.writeRecords(records)
      .then(() => {
        res.send({ file: fileName, recordsCount: keyValues.length, quRows: results.rows, totalRec: total, query: query });
        console.log('CSV file URL sent successfully');
      })
      .catch((error) => {
        console.log(error);
        res.status(500).send('Error generating CSV file');
      });
    } else {
      res.status(500).send('There are no records matching the specified filters right now.');
    }
    console.log(query);
    console.log(values);
  });

};

export const fetchDistinctCountry = async (req, res) => {
  connection.query("SELECT DISTINCT account_country FROM sfdc.account", function(error, results) {
    if(error) throw error;
    // console.log(results);
    res.send(results);
  });
}

export const fetchDistinctIndustry = async (req, res) => {
  connection.query("SELECT DISTINCT account_subindustry FROM sfdc.account", function(error, results) {
    if(error) throw error;
    // console.log(results);
    res.send(results);
  });
}

export const fetchDistinctTechnology = async (req, res) => {
  connection.query("SELECT DISTINCT json_array_elements_text(technographic->'technographic') as technographic_value FROM sfdc.account", function(error, results) {
    if(error) throw error;
    // console.log(results);
    res.send(results);
  })
}





















export default router
