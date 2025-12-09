import express from "express";
import { connection } from "../connection/pg.js";
import nodemailer from "nodemailer";
import { users_table } from "../environments/tableConfig.js";

const router = express.Router();

export const findUserByEmail = async (mail) => {
    const email = mail;
    let foundUser = true;
    const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`
    let user = await connection.query(query, [email]);

    if (user.rowCount == 0) {
        foundUser = false;
    }

    return foundUser;

}

export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'noreply@icustomer.ai',
        pass: 'yslz yxuc dalk xoaq',
    },
});


// old
// export const transporter = nodemailer.createTransport({
//     host: "mail.grinfotech.com",
//     port: 465,
//     secure: true,
//     auth: {
//       user: 'madhan@grinfotech.com', // generated ethereal user
//       pass: 'Bgt56yhN@', // generated ethereal password
//     },
// });

// new
// export const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 587,
//     secure: true,
//     auth: {
//       user: 'googlesso@whoozbuying.com', // generated ethereal user
//       pass: 'Hwewe$&%kj()I', // generated ethereal password
//     },
// });

export default router;