import axios from "axios";
import express from "express";
import { v4 as uuid } from 'uuid';

const router = express.Router();

export const startAgent = async (req, res) => {
  try {
    // const { user_id, session_id, email, testClicked } = req.body;
    console.log(req.body)

    const config = {
      method: 'POST',
      url:  "http://3.236.218.40:8012/v1/contact/persona-leads",
      data: {
        ...req.body,
        company_info: [
            {
                ...req.body?.company_info[0],
                id: uuid()
            }
        ]
      },
      headers: {
          'Content-Type': 'application/json',
          'api-key': 'y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6'
      },
    };

    const response = await axios.request(config);
    
    // console.log(response)
    res.send(response?.data)
  } catch (error) {
    console.error("Error starting agent", error);
    res.status(500).json({ message: 'Error starting agent', error: error?.message });
  }
};

export default router;