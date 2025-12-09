import express from "express";
import {pool} from "../connection/pg_pool.js";
import async from 'async';
import { connection } from "../connection/pg.js";


const router = express.Router()
const baseUrl = 'https://bt412.us1.dbt.com/api/v2';
const token = 'dbtc_htIgueYRrbuXYPuJNhrSfcFkz4QrtfHLpIB9pMw38wfivgEeKI'; // Replace with your actual token

export const fetchDBTAccount = async (req, res) => {
    console.log("Fetch DBT Account - DBT cloud")
    try {
        const response = await axios.get(`${baseUrl}/accounts`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        // Handle the response as needed
        const stautusCode = response?.status?.code
        if(stautusCode == 200){
            res.status(stautusCode).send(response.data);
        } else {
            res.status(stautusCode).send(response.data)
        }

    } catch (error) {
        console.error('Error fetching data from external API:', error);
        res.status(500).send({ message: 'Error fetching data from external API' });
    }
};

export const fetchDBTProjectsForAccount = async () => {
    const {account_id} = req.body

    try {
        const response = await axios.get(`${baseUrl}/accounts/${account_id}/projects`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        // Handle the response as needed
        const stautusCode = response?.status?.code
        if(stautusCode == 200){
            res.status(stautusCode).send(response.data);
        } else if(stautusCode == 400 && response?.status?.user_message == "The requested resource was not found. Please check that you have the proper permissions. If you are seeing this in error, please contact support!"){
            fetchDBTAccount()
            return fetchDBTProjectsforAccount()
        } 
        else {
            res.status(stautusCode).send(response.data)
        }
    } catch (error) {
        console.error('Error fetching data from external API:', error);
        res.status(500).send({ message: 'Error fetching data from external API' });
    }
}

// export const 
