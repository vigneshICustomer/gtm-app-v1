import express from "express";
import { connection } from "../connection/pg.js";
import PDFDocument from 'pdfkit';
import fs from 'fs';
import htmlToPdf from 'html-pdf';
import puppeteer from 'puppeteer';
import { icp_table, users_table } from "../environments/tableConfig.js";
const router = express.Router();

function span_generatetor(elements){
    return elements.map(element => `<li><p>${element}</p></li>`);
}

function pdf_html_generate(icp, name){
    // console.log('icp');
    // console.log(icp);
    // console.table(icp.updated_at);
    // console.log(icp.updated_at);
    // console.log('icp');
    var icp_name = icp.icp_name;
    var country = icp.country == null || icp.country == '' || icp.country == undefined ? `<li><p>-</p></li>` : icp.country.includes("|") == true ? span_generatetor(icp.country.split('|')) : `<li><p>${icp.country}</p></li>`;
    var industry = icp.industry == null || icp.industry == '' || icp.industry == undefined ? `<li><p>-</p></li>` : icp.industry.includes("|") == true ? span_generatetor(icp.industry.split('|')) : `<li><p>${icp.industry}</p></li>`;
    var revenue = icp.revenue == null || icp.revenue == '' || icp.revenue == undefined ? `<li><p>-</p></li>` : icp.revenue.includes("|") == true ? span_generatetor(icp.revenue.split('|')) : `<li><p>${icp.revenue}</p></li>`;
    var keyword = icp.keyword == null || icp.keyword == '' || icp.keyword == undefined ? `<li><p>-</p></li>` : icp.keyword.includes("|") == true ? span_generatetor(icp.keyword.split('|')) : `<li><p>${icp.keyword}</p></li>`;
    var region = icp.region == null || icp.region == '' || icp.region == undefined ? `<li><p>-</p></li>` : icp.region.includes("|") == true ? span_generatetor(icp.region.split('|')) : `<li><p>${icp.region}</p></li>`;
    var gics = icp.gics == null || icp.gics == '' || icp.gics == undefined ? `<li><p>-</p></li>` : icp.gics.includes(",") == true ? span_generatetor(icp.gics.split(',')) : `<li><p>${icp.gics}</p></li>`;
    var employee = icp.employee == null || icp.employee == '' || icp.employee == undefined ? `<li><p>-</p></li>` : icp.employee.includes("|") == true ? span_generatetor(icp.employee.split('|')) : `<li><p>${icp.employee}</p></li>`;
    var user_keywords = icp.user_keywords == null || icp.user_keywords == '' || icp.user_keywords == undefined ? `<li><p>-</p></li>` : icp.user_keywords.includes("|") == true ? span_generatetor(icp.user_keywords.split('|')) : `<li><p>${icp.user_keywords}</p></li>`;
    console.table({
        icp_name: icp_name,
        country: country,
        industry: industry,
        revenue: revenue,
        keyword: keyword,
        region: region,
        gics: gics,
        employee: employee,
        user_keywords: user_keywords
    })
    const logo =
      '<img src="data:image/png;base64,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" alt="" />';
    var html = `<html>
        <head>
            <title>Whoozbuying</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Poppins&display=swap');
                html {
                    -webkit-print-color-adjust: exact;
                }
                *{
                    font-family: 'Poppins', sans-serif;
                }
                main {
                    margin: 2rem 0;
                }
                p {
                    margin: 0;
                }
                .col-grid {
                    padding-top: 0.6rem;
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    row-gap: 2rem;
                    column-gap: 1rem;
                }
                .img-box img {
                    margin-bottom: 0.5rem;
                }
                .box-1 {
                    padding: 1rem;
                    border-radius: 10px;
                    border: 1px solid #39979d;
                    background: #39979d24;
                    margin-bottom: 0.5rem;
                }
                .topic {
                    display: grid;
                    grid-template-columns: 1fr 2fr;
                }
                .created {
                    margin-top: 0.6rem;
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                }
                .created-name {
                    text-align: right;
                }
                .icp-name {
                    text-align: right;
                    color: rgb(70, 68, 68);
                    font-size: 1.2rem;
                    font-weight: 600;
                    line-height: 0.43rem;
                }
                .box-1 img {
                    width: 180px;
                }
                .box-1 h3 {
                    margin-left: 1rem;
                    text-align: left;
                    font-size: 1.2rem;
                    text-transform: uppercase;
                }
                .box-1 ul {
                    margin: 0;
                    padding: 0;
                    list-style: none;
                }
                .box-1 ul li {
                    margin-bottom: 1px;
                }
                .box-1 ul li:last-child {
                    margin-bottom: 0px;
                }
                .box-1 ul li p {
                    font-size: 13px;
                }
                .box {
                    padding: 0.5rem;
                    border-radius: 10px;
                    display: flex;
                    flex-direction: column;
                    
                    height: 100%;
                    border: 1px solid #dfdfdf;
                }
                .box .box-title {
                    font-size: 16px;
                    text-transform: uppercase;
                    margin-bottom: 0.5px;
                }
                .title-box {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .box ul {
                    list-style: none;
                    padding-left: 0px;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 5px;
                }
                .box ul li {
                    padding: 5px 10px;
                    border: 1px solid #dfdfdf;
                    border-radius: 5px;
                    background: #01989d;
                    color: white;
                }
                .box ul li p {
                    font-size: 13px;
                    margin-bottom: 0px;
                }
                .col-m {
                    margin-bottom: 0rem;
                }
                .row{
                    padding: 1rem;
                }
            </style>
        </head>
        <body>
          <main>
            <section>
              <div class="container">
                <div class="row">
                  <div class="col-m">
                    <div class="box-1 c-box">
                        <div class="topic">
                            <img src="https://wbapp.whoozbuying.com/static/media/ICP-T_main.359a095c29519e845feb.png">
                        <h3>Ideal Customer Profile </h3>
                      </div>
                      <div class="created">
                        <span>Created at : ${new Date(icp.created_at).toDateString()} </span>
                        <p class="icp-name">ICP Name : ${icp_name}</p>
                        <span>Updated at : ${new Date(icp.updated_at).toDateString()}</span>
                        <span class="created-name">Created by : ${name} </span>
                      </div>
                    </div>
                  </div>
                  <div class="col-grid">
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">Region</h3>
                        </div>
                        <ul>`;
                          Array.isArray(region) == true ? region.map(region => html += region) : html += region;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">Country</h3>
                        </div>
                        <ul>`;
                          Array.isArray(country) == true ? country.map(country => html += country) : html += country;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">Industry</h3>
                        </div>
                        <ul>`;
                          Array.isArray(industry) == true ? industry.map(industry => html += industry) : html += industry;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">GICS Code</h3>
                        </div>
                        <ul>`;
                          Array.isArray(gics) == true ? gics.map(gics => html += gics) : html += gics;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">Revenue Range </h3>
                        </div>
                        <ul>`;
                          Array.isArray(revenue) == true ? revenue.map(revenue => html += revenue) : html += revenue;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">Employee Range</h3>
                        </div>
                        <ul>`;
                          Array.isArray(employee) == true ? employee.map(employee => html += employee) : html += employee;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">User Persona Keywords</h3>
                        </div>
                        <ul>`;
                          Array.isArray(user_keywords) == true ? user_keywords.map(user_keywords => html += user_keywords) : html += user_keywords;
                        html += `</ul>
                      </div>
                    </div>
                    <div class="col-m">
                      <div class="box c-box">
                        <div class="box-header">
                          <h3 class="box-title">Buyer Personal Keywords</h3>
                        </div>
                        <ul>`;
                          Array.isArray(keyword) == true ? keyword.map(keyword => html += keyword) : html += keyword;
                        html += `</ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </body>
      </html>`;
    return html;
} 

export const getAllIcpData = async (req, res) => {
    const {user_id} = req.body;
    // const query = `SELECT icp.*, users.${users_table.name}, ${users_table.organization_name}, ${users_table.organization_domain} FROM ${icp_table.schemaTableName} AS icp JOIN ${users_table.schemaTableName} AS users ON icp.${icp_table.user_id} = users.${users_table.id} WHERE ${users_table.organization_domain} = $1 AND ${icp_table.isdeleted}=0`
    const query = `SELECT * FROM ${icp_table.schemaTableName} WHERE ${icp_table.user_id} = $1 AND ${icp_table.isdeleted}=0`
    connection.query(query, [user_id], (error, results) => {
      if (error) {
        console.log(error, "ye wala error");
        res.status(500).json({ message: 'Error fetching data' });
      } else {
        res.send(results.rows);
        // console.log(results);
      }
    });   
}

export const getIcpData = async (req, res) => {
  const id = req.params.id;
  const query = `SELECT icp.*, users.${users_table.name}, ${users_table.organization_name}, ${users_table.organization_domain} FROM ${icp_table.schemaTableName} AS icp JOIN ${users_table.schemaTableName} AS users ON icp.${icp_table.user_id} = users.${users_table.id} WHERE ${icp_table.id}=${id} AND ${icp_table.isdeleted}=0`
  connection.query(query, [domain], (error, results) => {
    if (error) {
      console.log(error, "ye wala error");
      res.status(500).json({ message: 'Error fetching data' });
    } else {
      res.send(results.rows);
      // console.log(results);
    }
  });   
}

let roleVal, funcVal, phrases, persona, updateddate, story, challenges, needs;
const apiHandle = (data) => {
  roleVal = data?.output?.role?.slice(1, -1)?.split(', ')?.map(value => value?.replace(/['"]/g, ''))?.join('|');
  funcVal = data?.output?.function?.slice(1, -1)?.split(', ')?.map(value => value?.replace(/['"]/g, ''))?.join('|');

  phrases = [
    'The input string does not match any entries in the list.',
    'Please provide a valid input.',
    'Please provide a user input string.',
    'It seems like you didnt provide any input string. Please provide a string to proceed.',
    'No entries found.',
    'No match found.',
    'No matches found.',
    'Others',
    ''
  ];

  function transformString(input) {
    if (phrases.includes(input)) {
      return 'Unknown';
    }
    return input;
  }

  roleVal = transformString(roleVal);
  funcVal = transformString(funcVal);

  function parseString(inputString) {
    let lines = inputString.split('\n').filter(line => line.trim() !== '');
  
    const userPersona = {};
    let currentKey = '';

    for (const line of lines) {
      const colonIndex = line.indexOf(':');

      if (colonIndex !== -1) {
        // This line contains a key and value
        currentKey = line.slice(0, colonIndex).trim();
        const value = line.slice(colonIndex + 1).trim();
        userPersona[currentKey] = value;
      } else if (currentKey !== '') {
        // This line contains a continuation of the previous value
        userPersona[currentKey] += ' ' + line.trim();
      }
    }

    console.log(userPersona)
  
    return userPersona;
  }

  const descriptionObject = parseString(data?.icp_description);

  console.log(descriptionObject);
  console.log(descriptionObject.Story);
  console.log(descriptionObject.Challenges);
  console.log(descriptionObject.Needs);
  console.log(descriptionObject['ICP ID']);
  console.log(descriptionObject['User Persona Name']);


  persona = descriptionObject['User Persona Name'] || descriptionObject['ICP ID'] || 'Unknown';
  story = descriptionObject.Story || 'Unknown';
  challenges = descriptionObject.Challenges || 'Unknown';
  needs = descriptionObject.Needs || 'Unknown';

  updateddate = new Date();
}

export const addICPonChange = async (req, res) => {
  const { inputValueData, user_id, tenant } = req.body;
  const id = req?.params?.id;
  let values;
  let query;
  console.log(id, "iddd");
  if (id === "null") {
    // Case 1: Creating a new ICP data
    if (inputValueData['Name'] !== "") {
      query = `SELECT * FROM ${icp_table.schemaTableName} WHERE ${icp_table.icp_name} = $1 AND ${icp_table.user_id} = $2 AND isDeleted = 0`;
      values = [inputValueData['Name'], user_id];
      connection.query(query, values, (error, results, fields) => {
        if (error) {
          throw error;
        }
        if (results.rows.length === 0) {
          query = `INSERT INTO ${icp_table.schemaTableName} (${icp_table.icp_name}, ${icp_table.region}, ${icp_table.industry}, ${icp_table.revenue}, ${icp_table.technographics}, ${icp_table.signals}, ${icp_table.employee}, ${icp_table.keyword}, ${icp_table.user_id}, ${icp_table.icp_stage}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${icp_table.id}`;
          values = [inputValueData['Name'], inputValueData['Geo'], inputValueData['Industry'], inputValueData['Revenue Range'], inputValueData['Technographics'], inputValueData['Signals'], inputValueData['Employee Range'], inputValueData['Buyer & User Persona Keywords'], user_id, "Incomplete"];
          connection.query(query, values, (error, results, fields) => {
            if (error) throw error;
            const newICPId = results.rows[0].id;
            res.status(200).json({ message: 'Name added successfully', id: newICPId });
          });
        } else {
          res.status(201).json({ message: 'ICP with this name already exists' });
        }
      });
    } else {
      res.status(400).json({ message: 'Name cannot be empty' });
    }
  } else {
    // Case 2: Updating an existing ICP data
    if (inputValueData['Name'] !== "") {
      query = `SELECT * FROM ${icp_table.schemaTableName} WHERE ${icp_table.icp_name} = $1 AND ${icp_table.user_id} =$2 AND ${icp_table.id} != $3 AND isDeleted = 0`;
      values = [inputValueData['Name'], user_id,id];
      connection.query(query, values, (error, results, fields) => {
        if (error) {
          throw error;
        }
        if (results.rows.length === 0) {
          query = `UPDATE ${icp_table.schemaTableName} SET ${icp_table.icp_name} = $1, ${icp_table.region} = $2, ${icp_table.industry} = $3, ${icp_table.revenue} = $4, ${icp_table.technographics} =$5, ${icp_table.signals} =$6, ${icp_table.employee} =$7, ${icp_table.keyword} =$8, ${icp_table.icp_stage} = $10 WHERE ${icp_table.id} = $9 RETURNING ${icp_table.id}`;
          values = [inputValueData['Name'], inputValueData['Geo'], inputValueData['Industry'], inputValueData['Revenue Range'], inputValueData['Technographics'], inputValueData['Signals'], inputValueData['Employee Range'], inputValueData['Buyer & User Persona Keywords'], id, "Incomplete"];
          connection.query(query, values, (error, results, fields) => {
            if (error) throw error;
            res.status(200).json({ message: 'ICP updated successfully', id: id });
          });
        } else {
          console.log("result", results.rows);
          res.status(201).json({ message: 'ICP with this name already exists' });
        }
      });
    } else {
      res.status(400).json({ message: 'Name cannot be empty' });
    }
  }
};

export const createICPRecord = async (req, res) => {
  // console.table(req.body);
  console.log(req.apiData);
  apiHandle(req.apiData);  
  const personaType = 'Buyer';
  const { inputValueData, user_id, edit } = req.body;
  const id = req.params.id
  // const query = `UPDATE ${icp_table.schemaTableName} SET ( ${icp_table.region}, ${icp_table.industry}, ${icp_table.revenue}, ${icp_table.technographics}, ${icp_table.signals}, ${icp_table.employee}, ${icp_table.keyword}, ${icp_table.user_id}, ${icp_table.role}, ${icp_table.function}, ${icp_table.persona}, ${icp_table.challenges}, ${icp_table.needs}, ${icp_table.story}, ${icp_table.apidata}, ${icp_table.ptype} WHERE ${icp_table.id}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) RETURNING ${icp_table.id}`;
  const query = `UPDATE ${icp_table.schemaTableName} SET 
  ${icp_table.region} = $1, 
  ${icp_table.industry} = $2, 
  ${icp_table.revenue} = $3, 
  ${icp_table.technographics} = $4, 
  ${icp_table.signals} = $5, 
  ${icp_table.employee} = $6, 
  ${icp_table.keyword} = $7, 
  ${icp_table.role} = $8, 
  ${icp_table.function} = $9, 
  ${icp_table.persona} = $10, 
  ${icp_table.challenges} = $11, 
  ${icp_table.needs} = $12, 
  ${icp_table.story} = $13, 
  ${icp_table.apidata} = $14, 
  ${icp_table.ptype} = $15,
  ${icp_table.icp_stage} = $16
  ${edit ? `, ${icp_table.updateddate} = NOW()` : ''}
  WHERE ${icp_table.id} = $17
  RETURNING ${icp_table.id}`;
  const values = [
    inputValueData['Geo'],
    inputValueData['Industry'], 
    inputValueData['Revenue Range']?.toLowerCase() === "skip" ? "" : inputValueData['Revenue Range'], 
    inputValueData['Technographics']?.toLowerCase() === "skip" ? "" : inputValueData['Technographics'], 
    inputValueData['Signals']?.toLowerCase() === "skip" ? "" : inputValueData['Signals'], 
    inputValueData['Employee Range']?.toLowerCase() === "skip" ? "" : inputValueData['Employee Range'], 
    inputValueData['Buyer & User Persona Keywords'], 
    roleVal, 
    funcVal, 
    persona, 
    challenges, 
    needs, 
    story, 
    req.apiData, 
    personaType, 
    "ICP Definition", 
    id
  ];
  connection.query(query, values, (error, results, fields) => {
    if (error) throw error;
    const newICPId = results.rows[0].id;
    res.status(200).json({ message: 'ICP created successfully', id: newICPId, apiData: req.apiData });
  });
};

export const createICPRecordWithoutID = async (req, res) => {
  // console.table(req.body);
  console.log(req.apiData);
  apiHandle(req.apiData);  
  const personaType = 'Buyer';
  const { inputValueData, user_id, edit } = req.body;
  console.log(inputValueData)
  // const id = req.params.id
  // console.log(id)
  // const query = `UPDATE ${icp_table.schemaTableName} SET ( ${icp_table.region}, ${icp_table.industry}, ${icp_table.revenue}, ${icp_table.technographics}, ${icp_table.signals}, ${icp_table.employee}, ${icp_table.keyword}, ${icp_table.user_id}, ${icp_table.role}, ${icp_table.function}, ${icp_table.persona}, ${icp_table.challenges}, ${icp_table.needs}, ${icp_table.story}, ${icp_table.apidata}, ${icp_table.ptype} WHERE ${icp_table.id}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) RETURNING ${icp_table.id}`;
  const query = `INSERT INTO ${icp_table.schemaTableName} (${icp_table.icp_name}, ${icp_table.region}, ${icp_table.industry}, ${icp_table.revenue}, ${icp_table.technographics}, ${icp_table.signals}, ${icp_table.employee}, ${icp_table.keyword}, ${icp_table.personakeyword}, ${icp_table.user_id}, ${icp_table.icp_stage}, ${icp_table.role}, ${icp_table.function}, ${icp_table.persona}, ${icp_table.challenges}, ${icp_table.needs}, ${icp_table.story}, ${icp_table.apidata}, ${icp_table.ptype}, ${icp_table.department}, ${icp_table.title}, ${icp_table.excompany}, ${icp_table.notcompany}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23) RETURNING ${icp_table.id}`;

  const values = [
    inputValueData["Name"],
    inputValueData['Geo'],
    inputValueData['Industry'], 
    inputValueData['Revenue Range']?.toLowerCase() === "skip" ? "" : inputValueData['Revenue Range'], 
    inputValueData['Technographics']?.toLowerCase() === "skip" ? "" : inputValueData['Technographics'], 
    inputValueData['Signals']?.toLowerCase() === "skip" ? "" : inputValueData['Signals'], 
    inputValueData['Employee Range']?.toLowerCase() === "skip" ? "" : inputValueData['Employee Range'], 
    inputValueData['ICPKeywords'], 
    inputValueData['PersonaKeywords'],
    user_id,
    "ICP Definition", 
    roleVal, 
    funcVal, 
    persona, 
    challenges, 
    needs, 
    story, 
    req.apiData, 
    personaType, 
    inputValueData['departments'],
    inputValueData['titles'],
    inputValueData['companies'],
    inputValueData['notCompanies']
  ];
  connection.query(query, values, (error, results, fields) => {
    if (error) throw error;
    const newICPId = results.rows[0].id;
    res.status(200).json({ message: 'ICP created successfully', id: newICPId, apiData: req.apiData });
  });
};


export const updateICPRecord = async (req, res) => {
  console.log(req.apiData);
  apiHandle(req.apiData);
  
  const { inputValueData } = req.body;
  const id = req.params.id;
  const query = `UPDATE ${icp_table.schemaTableName} SET ${icp_table.icp_name}=$1, ${icp_table.region}=$2, ${icp_table.industry}=$3, ${icp_table.revenue}=$4, ${icp_table.technographics}=$5, ${icp_table.signals}=$6, ${icp_table.employee}=$7, ${icp_table.keyword}=$8, ${icp_table.personakeyword}=$9, ${icp_table.role}=$10, ${icp_table.function}=$11, ${icp_table.persona}=$12, ${icp_table.challenges}=$13, ${icp_table.needs}=$14, ${icp_table.story}=$15, ${icp_table.updateddate}=$16, ${icp_table.apidata}=$17, ${icp_table.department}=$18, ${icp_table.title}=$19, ${icp_table.excompany}=$20, ${icp_table.notcompany}=$21 WHERE ${icp_table.id}=$22`;
  const values = [
    inputValueData["Name"],
    inputValueData['Geo'],
    inputValueData['Industry'], 
    inputValueData['Revenue Range']?.toLowerCase() === "skip" ? "" : inputValueData['Revenue Range'], 
    inputValueData['Technographics']?.toLowerCase() === "skip" ? "" : inputValueData['Technographics'], 
    inputValueData['Signals']?.toLowerCase() === "skip" ? "" : inputValueData['Signals'], 
    inputValueData['Employee Range']?.toLowerCase() === "skip" ? "" : inputValueData['Employee Range'], 
    inputValueData['ICPKeywords'], 
    inputValueData['PersonaKeywords'],
    roleVal, 
    funcVal, 
    persona, 
    challenges, 
    needs, 
    story, 
    updateddate, 
    req.apiData, 
    inputValueData['departments'],
    inputValueData['titles'],
    inputValueData['companies'],
    inputValueData['notCompanies'],
    id
  ];
  connection.query(query, values, (error, results, fields) => {
    if (error) {
      console.log(error);
      res.status(500).json({ message: 'Error updating data' });
    } else {
      console.log(results);
      res.status(200).json({ message: 'ICP updated successfully', apiData: req.apiData });
    }
  });
};

export const downloadICPRecord = async (req, res) => {
    const {id, name} = req.params;

    console.table(req.params);
    // Query data from PostgreSQL
    try {
      const query = await connection.query('SELECT * FROM ' + icp_table.schemaTableName + ' WHERE '+ icp_table.id + '= $1', [id]);
      const icp = query.rows[0];
      console.log(icp, name)

      // Generate pdf
      const tableHtml = pdf_html_generate(icp, name);

      const browser = await puppeteer.launch({ headless: true });
      const page = await browser.newPage();
      await page.setContent(tableHtml);
      const pdfBuffer = await page.pdf({ format: 'Letter' });
      await browser.close();

      // Set the response headers for PDF download
      res.setHeader('Content-disposition', 'attachment; filename=icp.pdf');
      res.setHeader('Content-type', 'application/pdf');

      // Send the PDF buffer in the response
      res.send(pdfBuffer);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: 'Error downloading PDF' });
    }
}

export const deleteICPRecord = async (req, res) => {
  const id = req.params.id;

  const query = `UPDATE ${icp_table.schemaTableName} SET ${icp_table.isdeleted}=$1 WHERE ${icp_table.id}=$2`;

  connection.query(query, [1, id], (error, results) => {
    if (error) {
      console.log(error);
      res.status(500).json({ message: 'Error updating data' });
    } else {
      console.log(results);
      res.status(200).json({ message: 'ICP Deleted successfully' });
    }
  });
};

export const activeICPRecord = async (req, res) => {
    const id = req.params.id;
    const status = req.params.status;
    
  
    connection.query('UPDATE sfdc.icp SET isactive=$1 WHERE id=$2', [status, id], (error, results) => {
      if (error) {
        console.log(error);
        res.status(500).json({ message: 'Error updating data' });
      } else {
        console.log(results);
        res.status(200).json({ message: 'ICP inactivated successfully' });
      }
    });
}

export const generateICP = async (req, res) => {
  const id = req.params.id;
  // const status = req.params.status;
  

  connection.query(
    `UPDATE ${icp_table.schemaTableName} 
     SET ${icp_table.icp_toggle} = CASE 
       WHEN ${icp_table.icp_toggle} = 'true' THEN 'false' 
       WHEN ${icp_table.icp_toggle} = 'false' THEN 'true' 
       ELSE ${icp_table.icp_toggle} 
     END 
     WHERE id = $1`,
    [id],
    (error, results) => {
      if (error) {
        console.log(error);
        res.status(500).json({ message: 'Error updating data' });
      } else {
        console.log(results);
        res.status(200).json({ message: 'ICP Generation started' });
      }
    }
  );
}

export const updatePDFRows = async (req, res) => {
  const rowId = req.params.id;
  const { label, newValue } = req.body;
  console.log(label);
  console.log(newValue);
  console.log(rowId);

  let tableName;
  let query;
  let values;

  if(label === 'Name') {
    query = `
      UPDATE ${icp_table.schemaTableName}
      SET
        ${icp_table.previous_persona} = ${icp_table.persona},
        ${icp_table.previous_challenges} = ${icp_table.challenges},
        ${icp_table.previous_needs} = ${icp_table.needs},
        ${icp_table.previous_story} = ${icp_table.story},
        ${icp_table.persona} = $1,
        ${icp_table.challenges} = $2,
        ${icp_table.needs} = $3,
        ${icp_table.story} = $4,
        ${icp_table.is_edited} = 1
      WHERE id = $5
    `;
    const { ptypeChallenges, ptypeNeeds, ptypeStory } = req.body;
    values = [newValue, ptypeChallenges, ptypeNeeds, ptypeStory, rowId];
  } else {
    let previous_tableName
    if (label === 'ICP Name') {
      tableName = icp_table.icp_name;
      previous_tableName = icp_table.previous_icp_name
    }
    else if(label === 'Persona Type') {
      tableName = icp_table.ptype;
      previous_tableName = icp_table.previous_ptype
    }
    else if (label === 'Story') {
      tableName = icp_table.story;
      previous_tableName = icp_table.previous_story
    }
    else if (label === 'Challenges') {
      tableName = icp_table.challenges;
      previous_tableName = icp_table.previous_challenges
    }
    else if (label === 'Needs') {
      tableName = icp_table.needs;
      previous_tableName = icp_table.previous_needs
    }

    query = `UPDATE ${icp_table.schemaTableName} SET ${previous_tableName} = ${tableName}, ${tableName} = $1, ${icp_table.is_edited} = 1 WHERE id = $2`;
    values = [newValue, rowId];
  }

  connection.query(query, values, (error, results) => {
    if (error) {
      console.log(error);
      res.status(500).json({ message: 'Error updating data' });
    } else {
      console.log(results);
      res.status(200).json({ message: 'Table updated successfully' });
    }
  });

}

export const checkForExistingName = async (req, res) => {
  const { icp_name, user_id } = req.body;
  const query = `SELECT * FROM ${icp_table.schemaTableName} WHERE ${icp_table.icp_name} = $1 AND ${icp_table.user_id} = $2 AND ${icp_table.isdeleted} = 0`;
  connection.query(query, [icp_name?.trim(), user_id], (error, results) => {
    if (error) {
      console.log(error);
      res.status(500).json({ message: 'Error fetching data' });
    } else {
      console.log(results);
      if (results.rows.length > 0) {
        res.status(200).json({ message: 'ICP with this name already exists' });
      } else {
        res.status(201).json({ message: 'Name available' });
      }
    }
  });
}


export default router;