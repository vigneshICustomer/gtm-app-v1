import axios from 'axios';
import { connection } from '../connection/pg.js';
import { biooraclereport_table } from '../environments/tableConfig.js';
import {Blob} from 'buffer'
const bioOracleInput = async (req, res) => {
    try {
        const { hcp_report, dtc_report, master_target_list } = req.files;

        // Accessing file data directly from the buffer property
        const hcp_reportBuffer = hcp_report[0].buffer;
        const dtc_reportBuffer = dtc_report[0].buffer;
        const master_target_listBuffer = master_target_list[0].buffer;

        // Assuming you're converting the buffer data to UTF-8 encoded strings
        const hcp_reportData = hcp_reportBuffer.toString('utf16le');
        const dtc_reportData = dtc_reportBuffer.toString('utf16le');
        const master_target_listData = master_target_listBuffer.toString('utf16le');


        // Example: Creating FormData and configuring axios request
        const formData = new FormData();
        formData.append('hcp_report', hcp_reportBuffer, 'hcp_report.csv');
        formData.append('dtc_report', dtc_reportBuffer, 'dtc_report.csv');
        formData.append('master_target_list', master_target_listBuffer, 'master_target_list.xlsx');

        const config = {
            method: 'POST',
            url: 'http://34.203.168.212:8002/upload-files/',
            data: formData,
            params: {
                'date': '2024-01-16'
            },
            headers: {
                'token': 'Vr7pXhLbR6wA3yZuQdj2hkd32eF',
                ...formData.getHeaders(), // Include FormData headers
            },
        };

        // Making axios request
        const response = await axios.request(config);
        const responseData = response.data;

        // Sending response back
        res.status(200).json(responseData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', error: error, message: 'Server down, please try after sometime' });
    }
};

const bioOracleOutput = async (req, res) => {
    const { userid } = req.body;
    
    try {
        const query = `SELECT * FROM ${biooraclereport_table.schemaTableName} WHERE user_id = '${userid}'`;
        console.log("Bio-oracle query", query)
	    connection.query(query, (error, results) => {
            if (error) {
                console.error(error);
                res.status(500).json({ message: 'Error fetching data' });
            } else {
                console.log(results);
                res.send(results.rows);
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


export  {
    bioOracleInput,
    bioOracleOutput
}
    
