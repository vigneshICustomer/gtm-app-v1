import express from "express";
import axios from 'axios';
import { connection } from "../connection/pg.js";
import environment from "../environments/environment.js";
const router = express.Router();

const frequestTrigger = async(req, res) => {
    try {
        const formData = req.body;

        console.log(formData,"sabcds");

        let data = JSON.stringify({
            "user_id": formData[0].userid,
            "filename": formData[0].filename,
            "integration_schema" : ""
        });

        console.log(data);

        let config = {
            method: 'POST',
            url: 'http://34.203.168.212:8010/start_job',
            headers: {
                'token': 'Vr7pXhLbR6wA3yZuQ2eF',
                'Content-Type': 'application/json'
            },
            data : data
        };
        axios.request(config)
            .then((response) => {

                req.apiData = response.data;
                
            })
            .catch((error) => {
                console.log(error?.response?.data, "frequest External API error");
                // res.send({ status: 'error', error: error, message: 'Server down, please try after sometime' });
        });
    } catch (err) {
        res.status(500).json({ message: 'Error making API call' });
    }
}

export default frequestTrigger;