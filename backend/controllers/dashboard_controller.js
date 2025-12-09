import express from "express";
import {pool} from "../connection/pg_pool.js";
import async from 'async';
import { connection } from "../connection/pg.js";

import { icp_table, list_table } from "../environments/tableConfig.js";

const router = express.Router();

const fetchAndCount = async (columnName) => {
    try {
      const queryResult = await connection.query(
        `SELECT ${columnName} FROM sfdc.exploreaudience`
      );
  
      console.log(queryResult.rows);
      const counts = {};
      queryResult.rows.forEach((item) => {
        const value = item[columnName];
        if (counts[value]) {
          counts[value]++;
        } else {
          counts[value] = 1;
        }
      });
      console.log(counts);
  
      // Convert the counts object to an array of objects
      const resultArray = Object.entries(counts).map(([key, count]) => ({
        [key]: count,
      }));
  
      // Sort the resultArray in descending order based on the counts
      resultArray.sort((a, b) => Object.values(b)[0] - Object.values(a)[0]);
  
      return resultArray.slice(0, 4);
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

// Route handler - fetching account_industry
export const IndustryCount = async (req, res) => {
    try {
      const resultArray = await fetchAndCount("account_industry");
      console.log(resultArray);
      res.json(resultArray);
      // await pool.end(); // Close the connection
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong!" });
    }
};

// Route handler - fetching account_revenue
export const RevenueCount = async (req, res) => {
    try {
      const resultArray = await fetchAndCount("account_revenue");
      res.json(resultArray);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong!" });
    }
};
  
// Route handler - fetching account_country_name
export const CountryCount = async (req, res) => {
    try {
        const resultArray = await fetchAndCount("account_country");
        res.json(resultArray);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Something went wrong!" });
    }
};

// Route handler - fetching account_continent_name
export const RegionCount = async (req, res) => {
    try {
      const resultArray = await fetchAndCount("account_continent");
      res.json(resultArray);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong!" });
    }
};
  
// Route handler - fetching account_employees
export const EmployeeCount = async (req, res) => {
    try {
      const resultArray = await fetchAndCount("account_employees");
      res.json(resultArray);
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong!" });
    }
};

// Route handler - fetching icp_name
export const ICPCount = async (req, res) => {
    try {
      const queryResult = await connection.query(`SELECT ${icp_table.icp_name} FROM ${icp_table.schemaTableName}`);
  
      const counts = {};
      queryResult.rows.forEach((item) => {
        const value = item[`${icp_table.icp_name}`];
        if (counts[value]) {
          counts[value]++;
        } else {
          counts[value] = 1;
        }
      });
  
      // Convert the counts object to an array of objects
      const resultArray = Object.entries(counts).map(([key, count]) => ({
        [key]: count,
      }));
  
      // Sort the resultArray in descending order based on the counts
      resultArray.sort((a, b) => Object.values(b)[0] - Object.values(a)[0]);
      res.json(resultArray.slice(0, 4));
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong!" });
    }
};

// Route handler - fetching listname
export const ListCount = async (req, res) => {
    try {
      const queryResult = await connection.query(`SELECT ${list_table.listname} FROM ${list_table.schemaTableName}`);
  
      const counts = {};
      queryResult.rows.forEach((item) => {
        const value = item[`${list_table.listname}`];
        if (counts[value]) {
          counts[value]++;
        } else {
          counts[value] = 1;
        }
      });
  
      // Convert the counts object to an array of objects
      const resultArray = Object.entries(counts).map(([key, count]) => ({
        [key]: count,
      }));
  
      // Sort the resultArray in descending order based on the counts
      resultArray.sort((a, b) => Object.values(b)[0] - Object.values(a)[0]);
      res.json(resultArray.slice(0, 4));
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Something went wrong!" });
    }
};

export const getICPList = async (req, res) => {
    const { domain } = req.body;
    console.table(req.body);
    pool.query('SELECT icp.id, icp.icp_name, icp.dashboard_table, icp.created_at, icp.updated_at FROM sfdc.icp AS icp JOIN sfdc.users AS users ON icp.user_id = users.id WHERE users.organization_domain = $1 AND isdeleted=0', [domain], function (error, results){
        if(error) throw error;
        console.log(results);
        if(results.rowCount > 0){
            res.send({
                status: 'success',
                data: results.rows
            })
        } else {
            res.send({
                status: 'error',
                message: 'No data found'
            })
        }
    })
}

export const getDashboardData = async (req, res) => {
    const { table_name } = req.body;
    console.table(req.body);

    getDashboard(table_name)

    function getDashboard(dashboard_tableName, domain){
        var query1 = `SELECT COUNT(DISTINCT wb_account_id) FROM sfdc.${dashboard_tableName}`;

        var query2 = `SELECT COUNT(DISTINCT wb_contact_id) FROM sfdc.${dashboard_tableName}`;

        var query3 = `SELECT COUNT(DISTINCT wb_contact_id)::float / COUNT(DISTINCT wb_account_id) as ratio FROM sfdc.${dashboard_tableName}`;

        var query4 = `SELECT account_industry, COUNT(DISTINCT wb_account_id) AS account_count_by_industry FROM sfdc.${dashboard_tableName} GROUP BY account_industry ORDER BY account_count_by_industry DESC`;

        var query5 =`SELECT account_country_name, COUNT(DISTINCT wb_account_id) AS account_count_by_country FROM sfdc.${dashboard_tableName} GROUP BY account_country_name ORDER BY account_count_by_country DESC`;

        var query6=`SELECT contact_job_level, COUNT(DISTINCT wb_contact_id) AS contact_count_by_job_level FROM sfdc.${dashboard_tableName} GROUP BY contact_job_level ORDER BY contact_count_by_job_level DESC`;

        var query7 =`SELECT contact_job_function, COUNT(DISTINCT wb_contact_id) AS contact_count_by_job_function FROM sfdc.${dashboard_tableName} GROUP BY contact_job_function ORDER BY contact_count_by_job_function DESC`;

        var query8 =`SELECT account_revenue, COUNT(DISTINCT wb_account_id) AS account_count_by_revenue_range FROM sfdc.${dashboard_tableName} GROUP BY account_revenue ORDER BY account_count_by_revenue_range DESC`;

        var query9 =`SELECT account_employees, COUNT(DISTINCT wb_account_id) AS account_count_by_employees_range FROM sfdc.${dashboard_tableName} GROUP BY account_employees ORDER BY account_count_by_employees_range DESC`;
        
        var query10 =`SELECT account_continent_name, COUNT(DISTINCT wb_account_id) AS account_count_by_continent_name FROM sfdc.${dashboard_tableName} GROUP BY account_continent_name ORDER BY account_count_by_continent_name DESC`;
        
        var query11 = `SELECT DATE_TRUNC('month', created_at) AS month, COUNT(DISTINCT wb_account_id) AS count FROM sfdc.tenant1 GROUP BY month ORDER BY month`;

        var query12 = `SELECT DATE_TRUNC('month', created_at) AS month, COUNT(DISTINCT wb_contact_id) AS count FROM sfdc.tenant1 GROUP BY month ORDER BY month`;

        var query13 = `SELECT date_trunc('month', created_at) AS month, count(*) AS total_icp, (count(*) FILTER (WHERE contact_feedback = 'No'))::float / count(*) * 100 AS rejection_rate FROM sfdc.tenant1 GROUP BY month ORDER BY month;`;

        var return_data = {};

        async.parallel([
            function(parallel_done) {
                pool.query(query1, [], function(err, results) {
                    if (err) return parallel_done(err);
                    return_data.totalICPAccounts = results.rows[0].count;
                    parallel_done();
                });
            },
            function(parallel_done2) {
                pool.query(query2, [], function(err, results) {
                    if (err) return parallel_done2(err);
                    return_data.totalICPContacts = results.rows[0].count;
                    parallel_done2();
                });
            },
            function(parallel_done3) {
                pool.query(query3, [], function(err, results) {
                    if (err) return parallel_done3(err);
                    return_data.ICPContactsRatio = results.rows[0].ratio;
                    parallel_done3();
                });
            },
            function(parallel_done4) {
                pool.query(query4, [], function(err, results) {
                    if (err) return parallel_done4(err);
                    return_data.accountsByIndustry = results.rows[0].account_count_by_industry;
                    return_data.accountsByIndustry1 = results.rows;
                    parallel_done4();
                });
            },
            function(parallel_done5) {
                pool.query(query5, [], function(err, results) {
                    if (err) return parallel_done5(err);
                    return_data.accountsByCountry = results.rows[0].account_count_by_country;
                    return_data.accountsByCountry1 = results.rows;
                    parallel_done5();
                });
            },
            function(parallel_done6) {
                pool.query(query6, [], function(err, results) {
                    if (err) return parallel_done6(err);
                    return_data.contractsByJobLevel = results.rows[0].contact_count_by_job_level;
                    return_data.contractsByJobLevel1 = results.rows;
                    parallel_done6();
                });
            },
            function(parallel_done7) {
                pool.query(query7, [], function(err, results) {
                    if (err) return parallel_done7(err);
                    return_data.contractsByJobFunction = results.rows[0].contact_count_by_job_function;
                    return_data.contractsByJobFunction1 = results.rows;
                    parallel_done7(); 
                });
            },
            function(parallel_done8) {
                pool.query(query8, [], function(err, results) {
                    if (err) return parallel_done8(err);
                    return_data.contractsByRevenue = results.rows[0].account_count_by_revenue_range;
                    return_data.contractsByRevenue1 = results.rows;
                    parallel_done8(); 
                });
            },
            function(parallel_done9) {
                pool.query(query9, [], function(err, results) {
                    if (err) return parallel_done9(err);
                    return_data.accountsByEmployees = results.rows[0].account_count_by_employees_range;
                    return_data.accountsByEmployees1 = results.rows;
                    parallel_done9(); 
                });
            },
            function(parallel_done10) {
                pool.query(query10, [], function(err, results) {
                    if (err) return parallel_done10(err);
                    return_data.accountsByRegion = results.rows[0].account_count_by_continent_name;
                    return_data.accountsByRegion1 = results.rows;
                    parallel_done10(); 
                });
            },
            function(parallel_done11) {
                pool.query(query11, [], function(err, results) {
                    if (err) return parallel_done11(err);
                    return_data.month_account = results.rows;
                    parallel_done11(); 
                });
            },
            function(parallel_done12) {
                pool.query(query12, [], function(err, results) {
                    if (err) return parallel_done12(err);
                    return_data.month_contact = results.rows;
                    parallel_done12(); 
                });
            },
            function(parallel_done13) {
                pool.query(query13, [], function(err, results) {
                    if (err) return parallel_done13(err);
                    return_data.rejection = results.rows;
                    parallel_done13(); 
                });
            }
        ], function(err) {
            if (err) console.log(err);
            // pool.end();
            res.send({status: 'success', data: return_data});
        });
    }
}

export default router