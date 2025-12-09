import express from "express";
import { connection } from "../connection/pg.js";
// import gtmcopilotLogo from "../../client_v3/src/assets//gtmcopilot_logo_s.png";
import nodemailer from 'nodemailer';
import environment, { emailImgLink } from "../environments/environment.js";
import { transporter } from "./controller.js";
import { levenshteinEditDistance } from 'levenshtein-edit-distance';
import { chat_table, invite_member_table, organisation_table, tenant_table, user_auth_table, users_table, user_sessions } from "../environments/tableConfig.js";
import crypto from 'crypto';
import jwt from 'jsonwebtoken'
import { parse } from "querystring";
import { autoApproval } from "./onboarding_controller.js";
import fs from 'fs/promises'; // Using the promise-based version of fs
import Handlebars from 'handlebars';
import { updateMemberInvite } from "./setting_controller.js";
import { approveAppRequest } from "./onboarding_controller.js";
import bcrypt from 'bcrypt'
const router = express.Router();

function verificationCode(length) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
        counter += 1;
    }
    return result;
}
export function generateApiKey(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let apiKey = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        apiKey += characters[randomIndex];
    }
    return apiKey;
}

export async function generateWelcomeEmail(name, app) {
    try {
        // Read the Handlebars template from the specified path
        const templateSource = await fs.readFile('emailTemplates/welcomeTemplate.hbs', 'utf8');

        // Compile the template
        const template = Handlebars.compile(templateSource);

        // Inject dynamic data into the template
        console.log(app, "------------------------------------------------------------");

        const welcomeLink = app;
        const emailContent = template({
            name,
            welcomeLink,
            logoUrl: emailImgLink // Example image URL
        });

        return emailContent;
    } catch (error) {
        console.error('Error reading or compiling email template:', error);
        throw error; // Handle errors appropriately
    }
}
function generatePasswordResetEmail(code, id) {
    const passwordResetEmail = `
    <table width="100%" bgcolor="#f7f7f7" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-spacing:0">
    <tr>
        <td bgcolor="white">
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%" align="center">
                <tr>
                    <td colspan="2">
                        <table bgcolor="#f7f7f7" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:#f7f7f7">
                            <tr>
                                <td style="padding:0px;margin:0px">
                                    <table bgcolor="#f7f7f7" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:red">
                                        <tr>
                                            <td>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="text-align:center;line-height:0;font-size:0;height:4px"></td>
                </tr>
                <tr>
                    <td>
                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #F6F6ED; border-top-left-radius: 16px; border-top-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:56px">
                                    <p style="margin:0px; margin-bottom: 20px; font-size:27px;padding-bottom:8px;letter-spacing: 1.5px;line-height:65px;font-family:Arial;font-weight:bold;color: #132231;">iCustomer</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:0;">
                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0">
                                        <tr>
                                                                                      <td width="30%">
                                                <table bgcolor="transparent" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0; margin-left: 50px; margin-top: 30px">
                                                    <tr>
                                                        <td style="padding: 0;">
                                                            <img style="display: block;" width="100%" src=${emailImgLink} alt="Logo">
                                                        </td>
                                                        <td>
                                                        <div style="width: 0; height: 0; border-top: 25px solid transparent; border-right: 36px solid #D95E3D; border-bottom: 25px solid transparent; margin-left: 110%; margin-bottom: 200%"></div>
                                                    </td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td width="50%" style="padding:0px 16px">
                                                <table bgcolor="#fff" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0; margin-left: 10px;">
                                                    <tr>
                                                        <td style="padding:0px 0px" width="300px">
                                                            <table width="100%" border="0" style="border-collapse:collapse;border-spacing:0;background:#D95E3D;border-radius:15px">
                                                                <tr>
                                                                    <td style="margin:0;padding:0;font-size:14px;color:#424242;line-height:19px;font-family:Arial,Helvetica,sans-serif;font-weight:normal;padding-top:16px; border-radius: 15px">
                                                                        <div style="padding-left:20px;margin:0px;background:#D95E3D; border-radius: inherit">
                                                                            <p style="margin:0px; margin-bottom: 10px; font-size:20px;line-height:30px;font-family:Arial,Helvetica,sans-serif;font-weight:bold;color: white;">Password Reset</p>
                                                                            <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">ADA to the rescue! Need help resetting your password? Click the reset link below!</p>
                                                                        </div>
                                                                    </td>
                                                                    
                                                                </tr>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>

                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px"></td>
                            </tr>
                        </table>

                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #98C0C4;  border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px">
                                    <div style="padding:25% 0% 20%;margin:0px ;text-align: left;">
                                        <table width="40%"  border="0" align="center" cellpadding="0" cellspacing="0"  style="background-color: #D95E3D; border-radius: 15px; float: center; margin-bottom: 30px">
                                            <tr>
                                                <td style="text-align:center;line-height:0;font-size:0;padding: 12px 18px 12px 0px;">
                                                    <a href=${environment.resetPassword + '?reset_code='+ code + '&user_id=' + id} target="_blank" style="display: inline-block; width: 100%; height: 100%; padding: 10px; text-decoration: none; color: white; font-size: 20px; font-family: Arial, Helvetica, sans-serif; font-weight: bold;">Password Reset</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
    `;

    return passwordResetEmail;
}
function bioOracleFilesProcessed() {
    const filesProcessedEmail = `
    <table width="100%" bgcolor="#f7f7f7" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-spacing:0">
    <tr>
        <td bgcolor="white">
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%" align="center">
                <tr>
                    <td colspan="2">
                        <table bgcolor="#f7f7f7" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:#f7f7f7">
                            <tr>
                                <td style="padding:0px;margin:0px">
                                    <table bgcolor="#f7f7f7" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:red">
                                        <tr>
                                            <td>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="text-align:center;line-height:0;font-size:0;height:4px"></td>
                </tr>
                <tr>
                    <td>
                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #F6F6ED; border-top-left-radius: 16px; border-top-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:56px">
                                    <p style="margin:0px; margin-bottom: 20px; font-size:27px;padding-bottom:8px;letter-spacing: 1.5px;line-height:65px;font-family:Arial;font-weight:bold;color: #132231;">iCustomer</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:0;">
                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0">
                                        <tr>
                                                                                      <td width="30%">
                                                <table bgcolor="transparent" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0; margin-left: 50px; margin-top: 30px">
                                                    <tr>
                                                        <td style="padding: 0;">
                                                            <img style="display: block;" width="100%" src=${emailImgLink} alt="Logo">   
                                                        </td>
                                                        <td>
                                                        <div style="width: 0; height: 0; border-top: 25px solid transparent; border-right: 36px solid #D95E3D; border-bottom: 25px solid transparent; margin-left: 110%; margin-bottom: 200%"></div>
                                                    </td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td width="50%" style="padding:0px 16px">
                                                <table bgcolor="#fff" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0; margin-left: 10px;">
                                                    <tr>
                                                        <td style="padding:0px 0px" width="300px">
                                                            <table width="100%" border="0" style="border-collapse:collapse;border-spacing:0;background:#D95E3D;border-radius:15px">
                                                                <tr>
                                                                    <td style="margin:0;padding:0;font-size:14px;color:#424242;line-height:19px;font-family:Arial,Helvetica,sans-serif;font-weight:normal;padding-top:16px; border-radius: 15px">
                                                                        <div style="padding-left:20px;margin:0px;background:#D95E3D; border-radius: inherit">
                                                                            <p style="margin:0px; margin-bottom: 10px; font-size:20px;line-height:30px;font-family:Arial,Helvetica,sans-serif;font-weight:bold;color: white;">Files Processed</p>
                                                                            <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">ADA reporting in Navigator! After tirelessly processing the data, it looks like we have completed the task for you. Click below to see the output</p>
                                                                        </div>
                                                                    </td>
                                                                    
                                                                </tr>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>

                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px"></td>
                            </tr>
                        </table>

                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #98C0C4;  border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px">
                                    <div style="padding:25% 0% 20%;margin:0px ;text-align: left;">
                                        <table width="40%"  border="0" align="center" cellpadding="0" cellspacing="0"  style="background-color: #D95E3D; border-radius: 15px; float: center; margin-bottom: 30px">
                                            <tr>
                                                <td style="text-align:center;line-height:0;font-size:0;padding: 12px 18px 12px 0px;">
                                                    <a href=${environment.bioOracleFilesProcessed} target="_blank" style="display: inline-block; width: 100%; height: 100%; padding: 10px; text-decoration: none; color: white; font-size: 20px; font-family: Arial, Helvetica, sans-serif; font-weight: bold;">View Output</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
    `;

    return filesProcessedEmail;
}
function bioOracleFilesError(errorMessage) {
    const filesErrorEmail = `
    <table width="100%" bgcolor="#f7f7f7" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-spacing:0">
    <tr>
        <td bgcolor="white">
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%" align="center">
                <tr>
                    <td colspan="2">
                        <table bgcolor="#f7f7f7" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:#f7f7f7">
                            <tr>
                                <td style="padding:0px;margin:0px">
                                    <table bgcolor="#f7f7f7" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:red">
                                        <tr>
                                            <td>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="text-align:center;line-height:0;font-size:0;height:4px"></td>
                </tr>
                <tr>
                    <td>
                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #F6F6ED; border-top-left-radius: 16px; border-top-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:56px">
                                    <p style="margin:0px; margin-bottom: 20px; font-size:27px;padding-bottom:8px;letter-spacing: 1.5px;line-height:65px;font-family:Arial;font-weight:bold;color: #132231;">iCustomer</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:0;">
                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0">
                                        <tr>
                                                                                      <td width="30%">
                                                <table bgcolor="transparent" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0; margin-left: 50px; margin-top: 30px">
                                                    <tr>
                                                        <td style="padding: 0;">
                                                            <img style="display: block;" width="100%" src=${emailImgLink} alt="Logo">
                                                        </td>
                                                        <td>
                                                        <div style="width: 0; height: 0; border-top: 25px solid transparent; border-right: 36px solid #D95E3D; border-bottom: 25px solid transparent; margin-left: 110%; margin-bottom: 200%"></div>
                                                    </td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td width="50%" style="padding:0px 16px">
                                                <table bgcolor="#fff" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0; margin-left: 10px;">
                                                    <tr>
                                                        <td style="padding:0px 0px" width="300px">
                                                            <table width="100%" border="0" style="border-collapse:collapse;border-spacing:0;background:#D95E3D;border-radius:15px">
                                                                <tr>
                                                                    <td style="margin:0;padding:0;font-size:14px;color:#424242;line-height:19px;font-family:Arial,Helvetica,sans-serif;font-weight:normal;padding-top:16px; border-radius: 15px">
                                                                        <div style="padding-left:20px;margin:0px;background:#D95E3D; border-radius: inherit">
                                                                            <p style="margin:0px; margin-bottom: 10px; font-size:20px;line-height:30px;font-family:Arial,Helvetica,sans-serif;font-weight:bold;color: white;">Error Reported</p>
                                                                            <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">ADA reporting in Navigator! After tirelessly trying to process the data, it looks like we have found some issues in the files. Error:- ${errorMessage}</p>
                                                                        </div>
                                                                    </td>
                                                                    
                                                                </tr>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>

                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px"></td>
                            </tr>
                        </table>

                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #98C0C4;  border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px">
                                    <div style="padding:25% 0% 20%;margin:0px ;text-align: left;">
                                        <table width="40%"  border="0" align="center" cellpadding="0" cellspacing="0"  style="background-color: #D95E3D; border-radius: 15px; float: center; margin-bottom: 30px">
                                            <tr>
                                                <td style="text-align:center;line-height:0;font-size:0;padding: 12px 18px 12px 0px;">
                                                    <a href=${environment.bioOracleFilesError} target="_blank" style="display: inline-block; width: 100%; height: 100%; padding: 10px; text-decoration: none; color: white; font-size: 20px; font-family: Arial, Helvetica, sans-serif; font-weight: bold;">Try Again</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
    `;

    return filesErrorEmail;
}
function generateLeadUpdates() {
    const leadsUpdateEmail = `
    <table width="100%" bgcolor="#f7f7f7" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-spacing:0">
    <tr>
        <td bgcolor="white">
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%" align="center">
                <tr>
                    <td colspan="2">
                        <table bgcolor="#f7f7f7" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:#f7f7f7">
                            <tr>
                                <td style="padding:0px;margin:0px">
                                    <table bgcolor="#f7f7f7" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:red">
                                        <tr>
                                            <td>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="text-align:center;line-height:0;font-size:0;height:4px"></td>
                </tr>
                <tr>
                    <td>
                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #F6F6ED; border-top-left-radius: 16px; border-top-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:56px">
                                    <p style="margin:0px; margin-bottom: 20px; font-size:27px;padding-bottom:8px;letter-spacing: 1.5px;line-height:65px;font-family:Arial;font-weight:bold;color: #132231;">iCustomer</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:0;">
                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0">
                                        <tr>
                                                                                      <td width="30%">
                                                <table bgcolor="transparent" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0; margin-left: 50px; margin-top: 30px">
                                                    <tr>
                                                        <td style="padding: 0;">
                                                            <img style="display: block;" width="100%" src=${emailImgLink} alt="Logo">
                                                        </td>
                                                        <td>
                                                        <div style="width: 0; height: 0; border-top: 25px solid transparent; border-right: 36px solid #D95E3D; border-bottom: 25px solid transparent; margin-left: 110%; margin-bottom: 200%"></div>
                                                    </td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td width="50%" style="padding:0px 16px">
                                                <table bgcolor="#fff" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0; margin-left: 10px;">
                                                    <tr>
                                                        <td style="padding:0px 0px" width="300px">
                                                            <table width="100%" border="0" style="border-collapse:collapse;border-spacing:0;background:#D95E3D;border-radius:15px">
                                                                <tr>
                                                                    <td style="margin:0;padding:0;font-size:14px;color:#424242;line-height:19px;font-family:Arial,Helvetica,sans-serif;font-weight:normal;padding-top:16px; border-radius: 15px">
                                                                        <div style="padding-left:20px;margin:0px;background:#D95E3D; border-radius: inherit">
                                                                            <p style="margin:0px; margin-bottom: 10px; font-size:20px;line-height:30px;font-family:Arial,Helvetica,sans-serif;font-weight:bold;color: white;">Lead Updates</p>
                                                                            <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">ADA reporting in Navigator! After tirelessly scanning the known universe of data, it looks like we have lead updates for you. Click below to see what I found!</p>
                                                                        </div>
                                                                    </td>
                                                                    
                                                                </tr>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>

                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px"></td>
                            </tr>
                        </table>

                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #98C0C4;  border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px">
                                    <div style="padding:25% 0% 20%;margin:0px ;text-align: left;">
                                        <table width="40%"  border="0" align="center" cellpadding="0" cellspacing="0"  style="background-color: #D95E3D; border-radius: 15px; float: center; margin-bottom: 30px">
                                            <tr>
                                                <td style="text-align:center;line-height:0;font-size:0;padding: 12px 18px 12px 0px;">
                                                    <a href=${environment.leadUpdates} target="_blank" style="display: inline-block; width: 100%; height: 100%; padding: 10px; text-decoration: none; color: white; font-size: 20px; font-family: Arial, Helvetica, sans-serif; font-weight: bold;">Lead Updates</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
    `;

    return leadsUpdateEmail;
}
function generateEnrichentUpdates(session_id) {
    const enrichmentUpdateEmail = `
    <table width="100%" bgcolor="#f7f7f7" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-spacing:0">
    <tr>
        <td bgcolor="white">
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%" align="center">
                <tr>
                    <td colspan="2">
                        <table bgcolor="#f7f7f7" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:#f7f7f7">
                            <tr>
                                <td style="padding:0px;margin:0px">
                                    <table bgcolor="#f7f7f7" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:red">
                                        <tr>
                                            <td>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="text-align:center;line-height:0;font-size:0;height:4px"></td>
                </tr>
                <tr>
                    <td>
                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #F6F6ED; border-top-left-radius: 16px; border-top-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:56px">
                                    <p style="margin:0px; margin-bottom: 20px; font-size:27px;padding-bottom:8px;letter-spacing: 1.5px;line-height:65px;font-family:Arial;font-weight:bold;color: #132231;">iCustomer</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:0;">
                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0">
                                        <tr>
                                                                                      <td width="30%">
                                                <table bgcolor="transparent" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0; margin-left: 50px; margin-top: 30px">
                                                    <tr>
                                                        <td style="padding: 0;">
                                                            <img style="display: block;" width="100%" src=${emailImgLink} alt="Logo">
                                                        </td>
                                                        <td>
                                                        <div style="width: 0; height: 0; border-top: 25px solid transparent; border-right: 36px solid #D95E3D; border-bottom: 25px solid transparent; margin-left: 110%; margin-bottom: 200%"></div>
                                                    </td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td width="50%" style="padding:0px 16px">
                                                <table bgcolor="#fff" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0; margin-left: 10px;">
                                                    <tr>
                                                        <td style="padding:0px 0px" width="300px">
                                                            <table width="100%" border="0" style="border-collapse:collapse;border-spacing:0;background:#D95E3D;border-radius:15px">
                                                                <tr>
                                                                    <td style="margin:0;padding:0;font-size:14px;color:#424242;line-height:19px;font-family:Arial,Helvetica,sans-serif;font-weight:normal;padding-top:16px; border-radius: 15px">
                                                                        <div style="padding-left:20px;margin:0px;background:#D95E3D; border-radius: inherit">
                                                                            <p style="margin:0px; margin-bottom: 10px; font-size:20px;line-height:30px;font-family:Arial,Helvetica,sans-serif;font-weight:bold;color: white;">Enrichment Updates</p>
                                                                            <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">ADA reporting in Navigator! After tirelessly scanning the known universe of data, it looks like we have some status on enrichment of your data. Click below to see what I found!</p>
                                                                        </div>
                                                                    </td>
                                                                    
                                                                </tr>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>

                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px"></td>
                            </tr>
                        </table>

                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #98C0C4;  border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px">
                                    <div style="padding:25% 0% 20%;margin:0px ;text-align: left;">
                                        <table width="40%"  border="0" align="center" cellpadding="0" cellspacing="0"  style="background-color: #D95E3D; border-radius: 15px; float: center; margin-bottom: 30px">
                                            <tr>
                                                <td style="text-align:center;line-height:0;font-size:0;padding: 12px 18px 12px 0px;">
                                                    <a href=https://app.gtmcopilot.com/chat?session=${session_id} target="_blank" style="display: inline-block; width: 100%; height: 100%; padding: 10px; text-decoration: none; color: white; font-size: 20px; font-family: Arial, Helvetica, sans-serif; font-weight: bold;">View Chat</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
    `;

    return enrichmentUpdateEmail;
}
function generateChatReportEmail(sendersName, parsedMessage) {
    const chatReportEmail = `
    <table width="100%" bgcolor="#f7f7f7" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-spacing:0">
    <tr>
        <td bgcolor="white">
            <table cellpadding="0" cellspacing="0" border="0" style="width:100%" align="center">
                <tr>
                    <td colspan="2">
                        <table bgcolor="#f7f7f7" width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:#f7f7f7">
                            <tr>
                                <td style="padding:0px;margin:0px">
                                    <table bgcolor="#f7f7f7" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0;background-color:red">
                                        <tr>
                                            <td>
                                            </td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="text-align:center;line-height:0;font-size:0;height:4px"></td>
                </tr>
                <tr>
                    <td>
                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #F6F6ED; border-top-left-radius: 16px; border-top-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:56px">
                                    <p style="margin:0px; margin-bottom: 20px; font-size:27px;padding-bottom:8px;letter-spacing: 1.5px;line-height:65px;font-family:Arial;font-weight:bold;color: #132231;">iCustomer</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:0;">
                                    <table width="100%" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0">
                                        <tr>
                                                                                      <td width="30%">
                                                <table bgcolor="transparent" cellpadding="0" cellspacing="0" border="0" align="left" style="border-collapse:collapse;border-spacing:0; margin-left: 50px; margin-top: 30px">
                                                    <tr>
                                                        <td style="padding: 0;">
                                                            <img style="display: block;" width="100%" src=${emailImgLink} alt="Logo">
                                                        </td>
                                                        <td>
                                                        <div style="width: 0; height: 0; border-top: 25px solid transparent; border-right: 36px solid #D95E3D; border-bottom: 25px solid transparent; margin-left: 110%; margin-bottom: 200%"></div>
                                                    </td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td width="50%" style="padding:0px 16px">
                                                <table bgcolor="#fff" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;border-spacing:0; margin-left: 10px;">
                                                    <tr>
                                                        <td style="padding:0px 0px" width="300px">
                                                            <table width="100%" border="0" style="border-collapse:collapse;border-spacing:0;background:#D95E3D;border-radius:15px">
                                                                <tr>
                                                                    <td style="margin:0;padding:0;font-size:14px;color:#424242;line-height:19px;font-family:Arial,Helvetica,sans-serif;font-weight:normal;padding-top:16px; border-radius: 15px">
                                                                        <div style="padding-left:20px;margin:0px;background:#D95E3D; border-radius: inherit">
                                                                            <p style="margin:0px; margin-bottom: 10px; font-size:20px;line-height:30px;font-family:Arial,Helvetica,sans-serif;font-weight:bold;color: white;">You received a chat!</p>
                                                                            <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">ADA reporting in Navigator! It looks like one of your colleague ${sendersName} has something interesting to share with you, check what they found.</p>
                                                                        </div>
                                                                    </td>
                                                                    
                                                                </tr>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>

                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px"></td>
                            </tr>
                        </table>

                        <table width="600" border="0" align="center" cellpadding="0" cellspacing="0" style="background-color: #98C0C4;  border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
                            <tr>
                                <td style="text-align:center;line-height:0;font-size:0;height:16px">
                                    <div style="padding:25% 0% 20%;margin:0px ;text-align: left;">
                                        <table width="95%" border="0" align="center" cellpadding="0" cellspacing="0"  style="background-color: #D95E3D; padding: 2px; border-radius: 15px; float: center; margin-bottom: 30px">
                                            <tr>
                                                <td style="text-align:center;line-height:0;font-size:0;padding: 12px 18px 12px 0px;">
                                                    <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">Question:- ${parsedMessage.emailQuestion}</p>
                                                    <p style="padding-bottom:4px;margin:0px;font-size:16px;line-height:21px;font-family:Helvetica;letter-spacing:3px;font-weight:normal;color:white;padding-bottom:16px">Response:- ${parsedMessage.emailAnswer}</p>
                                                </td>
                                                <td>
                                                ${parsedMessage.iframe}
                                                </td>
                                            </tr>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
    `;

    return chatReportEmail;
}
export async function generateVerificationEmail(name, code, id, redirectPath, app) {
    try {
        // Read the Handlebars template from the specified path
        const templateSource = await fs.readFile('emailTemplates/verificationTemplate.hbs', 'utf8');

        // Compile the template
        const template = Handlebars.compile(templateSource);

        // Inject dynamic data into the template
        const verificationLink = app.includes('app.gtmcopilot') ? `${app}?code=${code}&id=${id}&to=${redirectPath}` : `${app}${code}/${id}?to=${redirectPath}`;
        const emailContent = template({
            name,
            verificationLink,
            logoUrl: emailImgLink // Example image URL
        });

        return emailContent;
    } catch (error) {
        console.error('Error reading or compiling email template:', error);
        throw error; // Handle errors appropriately
    }
}

export function sendEmail(mailData) {
    return new Promise(function (myResolve, myReject) {
        console.log('email sending promise')
        transporter.sendMail(mailData, (err, info) => {
            console.log(err)
            if (err) throw myReject(err);
            if (info) {
                console.log('email sent successfully')
                myResolve(info);
            };
        })
    });
}

async function sendMail(id, code, email, type, additionalParameter, app) {
    console.log('sendEmail')
    const name = email.split('@')[0];
    const fromEmail = 'noreply@gtmcopilot.com';
    const toEmail = email;
    var mailData = {};
    if (type == 'verification') {
        const htmlContent = await generateVerificationEmail(name, code, id, additionalParameter, app);
        console.log('building mailData for verification email')
        var mailData = {
            from: fromEmail,
            to: toEmail,
            bcc: ["rohan@icustomer.ai"],
            subject: 'Verification email',
            text: 'Verification Email',
            html: htmlContent
        }
        console.log('mailData built successfully', mailData)
    }
    if (type == 'passwordReset') {
        console.log('building mailData for passwordReset email')
        var mailData = {
            from: fromEmail,
            to: toEmail,
            subject: 'Reset Password for your iCustomer account',
            text: 'Reset Password for your iCustomer account',
            html: generatePasswordResetEmail(code, id)
        }
        console.log('mailData built successfully', mailData)
    }
    if (type == 'welcome') {
        const htmlContent = await generateWelcomeEmail(name, app);
        var mailData = {
            from: fromEmail,
            to: toEmail,
            bcc: ["jiten@icustomer.ai", "david@icustomer.ai", "rohan@icustomer.ai", "ravi@icustomer.ai"],
            subject: 'Welcome to iCustomer ' + name.charAt(0).toLocaleUpperCase() + name.slice(1),
            text: 'Welcome',
            html: htmlContent
        };
        console.log('newMailData built successfully', mailData);

    }
    if (type == 'leadsUpdate') {
        var mailData = {
            from: fromEmail,
            to: toEmail,
            bcc: ["jiten@icustomer.ai", "sandeep@icustomer.ai", "rohan@icustomer.ai", "ravi@icustomer.ai"],
            subject: 'New Leads Identified for iCustomer Account',
            text: 'New Leads Identified for iCustomer Account',
            html: generateLeadUpdates()
        }
        console.log('newMailData built successfully', mailData);

    }
    if (type == 'enrichmentUpdate') {
        var mailData = {
            from: fromEmail,
            to: toEmail,
            bcc: ["jiten@icustomer.ai", "sandeep@icustomer.ai", "rohan@icustomer.ai", "ravi@icustomer.ai"],
            subject: 'New update on Enrichment status for iCustomer Account',
            text: 'New update on Enrichment status for iCustomer Account',
            html: generateEnrichentUpdates(code)
        }
        console.log('newMailData built successfully', mailData);

    }
    if (type == 'filesProcessed') {
        var mailData = {
            from: fromEmail,
            to: toEmail,
            bcc: ["jiten@icustomer.ai", "sandeep@icustomer.ai", "rohan@icustomer.ai", "ravi@icustomer.ai"],
            subject: 'GTMC Updates',
            text: 'GTMC Updates',
            html: bioOracleFilesProcessed()
        }
        console.log('newMailData built successfully', mailData);

    }
    if (type == 'bioOracleError') {
        var mailData = {
            from: fromEmail,
            to: toEmail,
            bcc: ["jiten@icustomer.ai", "sandeep@icustomer.ai", "rohan@icustomer.ai", "ravi@icustomer.ai"],
            subject: 'GTMC Updates',
            text: 'GTMC Updates',
            html: bioOracleFilesError(additionalParameter) //additionalParameter here is error message.
        }
        console.log('newMailData built successfully', mailData);

    }
    console.log('sending email')
    return sendEmail(mailData);
}

function sendChatMail(receiverEmails, senderName, message) {
    console.log('Raw message:', message);
    const parsedMessage = JSON.parse(message)
    console.log('Parsed message:', parsedMessage);
    console.log('sendEmail')
    const fromEmail = 'noreply@gtmcopilot.com';
    const toEmail = receiverEmails;
    var mailData = {};
    var mailData = {
        from: fromEmail,
        to: toEmail,
        bcc: ["jiten@icustomer.ai", "rohan@icustomer.ai"],
        subject: senderName + ' just shared a chat with you!',
        text: senderName + ' just shared a chat with you!',
        html: generateChatReportEmail(senderName, parsedMessage)
    }
    console.log('newMailData built successfully', mailData);
    console.log('sending email')
    return sendEmail(mailData);
}
export const login = async (req, res) => {
    const { email, password } = req.body;
    const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`
    connection.query(query, [email], function (error, results, fields) {
        if (error) throw error;
        if (results.rows.length > 0) {
            var pass = false;
            var verify = false;
            if (results.rows[0].password == password) {
                pass = true
                // res.send({status: "success", data: results.rows[0]});
            } else {
                pass = false;
                res.send({ status: "error", message: "Something Went Wrong!" });
            }

            if (results.rows[0].verify == 1 && results.rows[0].verification_code == 'verified') {
                verify = true;
            } else {
                verify = false;
                res.send({ status: "error", message: "Please verify your email to Login" });
            }
            if (pass && verify) {
                res.send({ status: "success", message: 'Login successful', data: results.rows[0] });
            }
        } else {
            res.send({ status: "error", message: "Valid users will be logged in!", data: [], errors: { user: "Invalid user!!!" } });
        }
    })
}

function generateSessionToken() {
    return crypto.randomBytes(32).toString('hex');
}

const checkPassword = async (userPassword, storedPassword) => {
    const isMatch = await bcrypt.compare(userPassword, storedPassword);
    if (isMatch) return true;
    
    const isOldMatch = await bcrypt.compare("old password", storedPassword);
    return isOldMatch;
};

export const loginJWT = async (req, res) => {
    try {
        const default_ip = "0.0.0.0";
        const ip =
            req.headers["x-real-ip"] ||
            req.headers["x-forwarded-for"] ||
            req.headers["cf-connecting-ip"] ||
            req.socket.remoteAddress ||
            default_ip;
        console.log(ip);
        const { email, password } = req.body;
        const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`;
        
        const results = await connection.query(query, [email]);
        
        console.log(results?.rows?.[0]?.requests_made)
        if (results?.rows?.[0]?.requests_made > 5) {
            return res.status(429).json({
                status: "error",
                message: "Too Many Requests! Come again in 24 hours!"
            })
        }
        console.log(results?.rows?.[0]?.requests_made)
        if (results?.rows?.[0]?.requests_made > 5) {
            return res.status(429).json({
                status: "error",
                message: "Too Many Requests! Come again in 24 hours!"
            })
        }
        if (results.rows.length > 0) {
            const user = results.rows[0];
            const match = await checkPassword(password, user?.password)
            if (!match) {
                return res.send({ status: "error", message: "Invalid credentials" });
            }

            if (user.verify !== 1 || user.verification_code !== 'verified') {
                return res.send({ status: "error", message: "Please verify your email to Login" });
            }

            // Generate JWT token
            const token = jwt.sign(user, environment.jwtSecretKey);

            // Create session
            const sessionToken = generateSessionToken();
            const expiresAt = new Date();
            expiresAt.setHours(expiresAt.getHours() + 24); // Session expires in 24 hours

            const sessionQuery = `
                INSERT INTO ${user_sessions.schemaTableName} 
                (${user_sessions.user_id}, ${user_sessions.session_token}, ${user_sessions.expires_at}, ${user_sessions.is_valid}, ${user_sessions.ip}, ${user_sessions.jwt_token})
                VALUES ($1, $2, $3, $4, $5, $6)
            `;

            await connection.query(sessionQuery, [user.id, sessionToken, expiresAt, true, ip, token]);

            const updateQuery = `
                UPDATE ${users_table.schemaTableName}
                SET ${users_table.requests_made} = 0
                WHERE ${users_table.email} = $1
            `
            connection.query(updateQuery, [email], (error, _results) => {
                if (error) {
                    console.error(error)
                    return res.status(500).json({
                        error: "Error Updating Request",
                        message: error?.message,
                        stack: error?.stack?.split("\n")
                    })
                } else {
                    // res.send({ status: "success", message: 'Login successful', token: token });
                    res.send({ 
                        status: "success", 
                        message: 'Login successful', 
                        token: token,
                        sessionToken: sessionToken 
                    });
                }
            })
        } else {
            res.send({ 
                status: "error", 
                message: "Invalid credentials", 
                errors: { user: "Invalid user!!!" } 
            });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).send({ 
            status: "error", 
            message: "An error occurred during login" 
        });
    }
}

export const logout = async (req, res) => {
    try {
        const sessionToken = req.headers["session-token"];
        
        if (!sessionToken) {
            return res.status(400).send({ 
                status: "error", 
                message: "Session token is required" 
            });
        }

        const query = `
            UPDATE ${user_sessions.schemaTableName}
            SET ${user_sessions.is_valid} = false
            WHERE ${user_sessions.session_token} = $1
        `;

        await connection.query(query, [sessionToken]);

        res.send({ 
            status: "success", 
            message: "Logged out successfully" 
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).send({ 
            status: "error", 
            message: "An error occurred during logout" 
        });
    }
}


export const getInviteData = async (req, res) => {
    const { invitation_id } = req.body;
  
    try {
      const query = `
    SELECT *
    FROM ${invite_member_table.schemaTableName} 
    WHERE ${invite_member_table.invitation_id} = $1 
  `;
      const value = [invitation_id];
  
      const result = await connection.query(query, value);
      res.send({ status: 'success', result: result.rows });
  
    } catch (error) {
      console.error('Error getting for dashboard:', error);
      res.send({ message: 'Error getting for dashboard' });
    }
  };
export const googleRegisterJWT = async (req, res) => {
    const { googleID, username, email, organization_name, organization_domain, name, app, role } = req.body;
    console.log(req.body);

    let org_id = null;

    const default_ip = "0.0.0.0";
    const ip =
        req.headers["x-real-ip"] ||
        req.headers["x-forwarded-for"] ||
        req.headers["cf-connecting-ip"] ||
        req.socket.remoteAddress ||
        default_ip;
    console.log(ip);

    try {
        // First query: Fetch organisation_id
        const queryOrg = `SELECT * FROM ${organisation_table.schemaTableName} WHERE ${organisation_table.organisation_name} = $1`;
        const orgResults = await new Promise((resolve, reject) => {
            connection.query(queryOrg, [organization_domain], (error, results) => {
                if (error) return reject(error);
                resolve(results);
            });
        });

        if (orgResults.rows.length > 0) {
            org_id = orgResults.rows[0].organisation_id;
        } else {
            org_id = null;
        }

        // Second query: Check if user exists by email
        const queryUser = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`;
        const userResults = await new Promise((resolve, reject) => {
            connection.query(queryUser, [email], (error, results) => {
                if (error) return reject(error);
                resolve(results);
            });
        });

        if (userResults.rows.length > 0) {
            const user = userResults.rows[0];

            // Check if googleID exists for the user
            if (user.google_id && user.google_id !== '') {
                if (user.google_id === googleID) {
                    const token = jwt.sign(user, environment.jwtSecretKey);
                    const sessionToken = generateSessionToken();
                    const expiresAt = new Date();
                    expiresAt.setHours(expiresAt.getHours() + 24);

                    const sessionQuery = `
                        INSERT INTO ${user_sessions.schemaTableName} 
                        (${user_sessions.user_id}, ${user_sessions.session_token}, ${user_sessions.expires_at}, ${user_sessions.is_valid}, ${user_sessions.ip}, ${user_sessions.jwt_token})
                        VALUES ($1, $2, $3, $4, $5, $6)
                    `;

                    await connection.query(sessionQuery, [user.id, sessionToken, expiresAt, true, ip, token]);
                    console.log(token);
                    return res.send({ status: 'success', token, sessionToken });
                } else {
                    return res.send({ status: 'error', message: 'Invalid Email' });
                }
            } else {
                // Update google_id for existing user
                const queryUpdateGoogleID = `UPDATE ${users_table.schemaTableName} SET ${users_table.google_id} = $1 WHERE ${users_table.email} = $2 RETURNING *`;
                const updateResults = await new Promise((resolve, reject) => {
                    connection.query(queryUpdateGoogleID, [googleID, email], (error, results) => {
                        if (error) return reject(error);
                        resolve(results);
                    });
                });

                if (updateResults.rows.length > 0) {
                    const token = jwt.sign(user, environment.jwtSecretKey);
                    console.log(token);
                    return res.send({ status: 'success', token });
                }
            }
        } else {
            // Insert a new user if not found
            const queryInsertUser = `INSERT INTO ${users_table.schemaTableName} (${users_table.username}, ${users_table.email}, ${users_table.google_id}, ${users_table.verification_code}, ${users_table.verify}, ${users_table.organization_name}, ${users_table.organization_domain}, ${users_table.name}, ${users_table.organisation_id}, ${users_table.role}) 
                                     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${users_table.id}`;
            const insertResults = await new Promise((resolve, reject) => {
                connection.query(queryInsertUser, [username, email, googleID, 'verified', 1, organization_name, organization_domain, name, org_id, role || "Admin"], (error, results) => {
                    if (error) return reject(error);
                    resolve(results);
                });
            });
            
            console.log(org_id, "+++++++++++++++")
            if (insertResults.rows.length > 0) {
                const userId = insertResults.rows[0].id;
                if (org_id === null && app.includes("onboard.icustomer")) {
                    await approveAppRequest({
                        body: {
                            user_id: userId,
                            plan_id: "c7206154-492f-481f-bf64-71935a8dbb9c",
                            organisation_name: organization_domain,
                            plan_type: "Freemium" 
                        }
                    }, res);
                }
                // Send Welcome email
                try {
                    updateMemberInvite(email)
                    const mailResponse = await sendMail("id", "code", email, 'welcome', null, app);
                    if (mailResponse.response.includes('250 OK')) {
                        console.log('Welcome email sent');
                    } else {
                        console.log('Welcome email sending error');
                    }
                } catch (mailError) {
                    console.error('Error sending Welcome email:', mailError);
                }


                const userResultsAfterInsert = await new Promise((resolve, reject) => {
                    connection.query(queryUser, [email], (error, userResults) => {
                        if (error) return reject(error);
                        resolve(userResults);
                    });
                });

                const token = jwt.sign(userResultsAfterInsert.rows[0], environment.jwtSecretKey);
                const sessionToken = generateSessionToken();
                const expiresAt = new Date();
                expiresAt.setHours(expiresAt.getHours() + 24);

                const sessionQuery = `
                    INSERT INTO ${user_sessions.schemaTableName} 
                    (${user_sessions.user_id}, ${user_sessions.session_token}, ${user_sessions.expires_at}, ${user_sessions.is_valid}, ${user_sessions.ip}, ${user_sessions.jwt_token})
                    VALUES ($1, $2, $3, $4, $5, $6)
                `;

                await connection.query(sessionQuery, [userResultsAfterInsert.rows[0].id, sessionToken, expiresAt, true, ip, token]);
                console.log(token);
                res.send({ status: 'success', token, sessionToken });
            }
        }
    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).send({ status: 'error', message: 'Server error' });
    }
};

export const googleLoginJWT = async (req, res) => {
    const { googleID, username, email, organization_name, organization_domain, name, app, role, inviteID } = req.body;
    console.log(req.body);

    let org_id = null;

    const default_ip = "0.0.0.0";
    const ip =
        req.headers["x-real-ip"] ||
        req.headers["x-forwarded-for"] ||
        req.headers["cf-connecting-ip"] ||
        req.socket.remoteAddress ||
        default_ip;
    console.log(ip);

    try {

        let invited = false;

        if (inviteID && inviteID !== 'false') {
            const getQuery = `
                SELECT ${invite_member_table.email}, ${invite_member_table.organisation_id} FROM ${invite_member_table.schemaTableName} WHERE ${invite_member_table.invitation_id} = $1
            `
            connection.query(getQuery, [inviteID], (error, results) => {
                if (error) {
                    return res.status(500).json({
                        error: "Error while getting user email",
                        stack: error?.stack?.split("\n"),
                        message: error?.message
                    })
                } else {
                    if (results?.rows?.length <= 0) {
                        return res.status(500).json({
                            error: "No invited user",
                            stack: error?.stack?.split("\n"),
                            message: error?.message
                        })
                    } else {
                        const extractedEmail = results?.rows?.[0]?.email
                        if (extractedEmail !== email) {
                            return res.status(403).json({
                                error: "Member is different than one who is invited",
                                message: "Sign in using invited member"
                            })
                        }
                        const updateQuery = `
                            UPDATE ${invite_member_table.schemaTableName}
                            SET ${invite_member_table.accepted} = true
                            WHERE ${invite_member_table.invitation_id} = $1
                        `
                        connection.query(updateQuery, [inviteID], (err, resu) => {
                            if (err) {
                                return res.status(500).json({
                                    error: "Error while updating accept state",
                                    stack: error?.stack?.split("\n"),
                                    message: error?.message
                                })
                            } else {
                                invited = true;
                                console.log("invited")
                                const insertIntoUserQuery = `
                                    INSERT INTO ${users_table.schemaTableName} (${users_table.email}, ${users_table.username}, ${users_table.google_id}, ${users_table.name}, ${users_table.role}, ${users_table.verification_code}, ${users_table.verify}, ${users_table.organisation_id}, ${users_table.organization_domain})
                                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                                    RETURNING *
                                `
                                connection.query(insertIntoUserQuery, [extractedEmail, username, googleID, name, role, 'verified', 1, results?.rows?.[0]?.organisation_id, organization_domain || "icustomer.ai"], (e, r) => {
                                    if (e) {
                                        return res.status(500).json({
                                            error: "Error while inserting into users table",
                                            stack: error?.stack?.split("\n"),
                                            message: error?.message
                                        })
                                    } else {
                                        const user = r?.rows?.[0]
                                        console.log(user, "r?.rows")
                                        const token = jwt.sign(user, environment.jwtSecretKey);
                                        console.log(token);
                                        const sessionToken = generateSessionToken();
                                        const expiresAt = new Date();
                                        expiresAt.setHours(expiresAt.getHours() + 24);
                    
                                        const sessionQuery = `
                                            INSERT INTO ${user_sessions.schemaTableName} 
                                            (${user_sessions.user_id}, ${user_sessions.session_token}, ${user_sessions.expires_at}, ${user_sessions.is_valid}, ${user_sessions.ip}, ${user_sessions.jwt_token})
                                            VALUES ($1, $2, $3, $4, $5, $6)
                                        `;
                    
                                        connection.query(sessionQuery, [user.id, sessionToken, expiresAt, true, ip, token], (lastErr, _lastRes) => {
                                            if (lastErr) {
                                                return res.status(500). json({
                                                    error: "Error inserting session",
                                                    stack: error?.stack?.split("\n"),
                                                    message: error?.message
                                                })
                                            } else {
                                                return res.send({ status: 'success', token, sessionToken });
                                            }
                                        });
                                    }
                                })
                            }
                        })
                    }
                }
            })
        } else {
            // First query: Fetch organisation_id
            const queryOrg = `SELECT * FROM ${organisation_table.schemaTableName} WHERE ${organisation_table.organisation_name} = $1`;
            const orgResults = await new Promise((resolve, reject) => {
                connection.query(queryOrg, [organization_domain], (error, results) => {
                    if (error) return reject(error);
                    resolve(results);
                });
            });
    
            if (orgResults.rows.length > 0) {
                org_id = orgResults.rows[0].organisation_id;
            } else {
                org_id = null;
            }
    
            // Second query: Check if user exists by email
            const queryUser = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`;
            const userResults = await new Promise((resolve, reject) => {
                connection.query(queryUser, [email], (error, results) => {
                    if (error) return reject(error);
                    resolve(results);
                });
            });
    
            if (userResults.rows.length > 0 || invited) {
                const user = userResults?.rows[0];
    
                // Check if googleID exists for the user
                if (user?.google_id && user?.google_id !== '') {
                    if (user.google_id === googleID) {
                        const token = jwt.sign(user, environment.jwtSecretKey);
                        const sessionToken = generateSessionToken();
                        const expiresAt = new Date();
                        expiresAt.setHours(expiresAt.getHours() + 24);
    
                        const sessionQuery = `
                            INSERT INTO ${user_sessions.schemaTableName} 
                            (${user_sessions.user_id}, ${user_sessions.session_token}, ${user_sessions.expires_at}, ${user_sessions.is_valid}, ${user_sessions.ip}, ${user_sessions.jwt_token})
                            VALUES ($1, $2, $3, $4, $5, $6)
                        `;
    
                        await connection.query(sessionQuery, [user.id, sessionToken, expiresAt, true, ip, token]);
                        console.log(token);
                        return res.send({ status: 'success', token, sessionToken });
                    } else {
                        return res.send({ status: 'error', message: 'Invalid Email' });
                    }
                } else {
                    // Update google_id for existing user
                    const queryUpdateGoogleID = `UPDATE ${users_table.schemaTableName} SET ${users_table.google_id} = $1 WHERE ${users_table.email} = $2 RETURNING *`;
                    const updateResults = await new Promise((resolve, reject) => {
                        connection.query(queryUpdateGoogleID, [googleID, email], (error, results) => {
                            if (error) return reject(error);
                            resolve(results);
                        });
                    });
    
                    if (updateResults.rows.length > 0) {
                        const token = jwt.sign(user, environment.jwtSecretKey);
                        console.log(token);
                        return res.send({ status: 'success', token });
                    }
                }
            } else {
                // Send error message to  a new user if not found
    
                res.send({ status: "error", message: "Account not found please contact your origanization admin" });
                
            }
        }

    } catch (error) {
        console.error('Error during registration in googleLoginJWT:', error);
        res.status(500).send({ status: 'error', message: 'Server error' });
    }
};




export const googleRegister = async (req, res) => {
    const { googleID, username, email, organization_name, organization_domain, name } = req.body;
    console.log(req.body);
    const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`
    connection.query(query, [email], function (error, results, fields) {
        if (error) throw error;
        if (results.rows.length > 0) {
            if (results.rows[0].google_id != '' && results.rows[0].google_id != null) {
                if (results.rows[0].google_id == googleID) {
                    // console.log(results)
                    res.send({ status: 'success', data: results.rows });
                } else {
                    // console.log(results)
                    res.send({ status: 'error', message: 'Invalid Email' });
                }
            } else {
                const query2 = `UPDATE ${users_table.schemaTableName} SET ${users_table.google_id} = $1 WHERE ${users_table.email} =$2 RETURNING *`
                connection.query(query2, [googleID, email], function (error, update_results, fields) {
                    if (error) throw error;
                    // console.log(update_results)
                    if (update_results.rows) {
                        res.send({ status: 'success', data: results.rows })
                    }
                })
            }
        } else {
            const query3 = `INSERT INTO ${users_table.schemaTableName} (${users_table.username}, ${users_table.email}, ${users_table.google_id}, ${users_table.verification_code}, ${users_table.verify}, ${users_table.organization_name}, ${users_table.organization_domain}, ${users_table.name}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING ${users_table.id}`;
            connection.query(query3, [username, email, googleID, 'verified', 1, organization_name, organization_domain, name], function (error, results, fields) {
                if (error) throw error;
                if (results.rows.length > 0) {
                    sendMail("id", "code", email, 'welcome')
                        .then(mail => {
                            if (mail.response.includes('250 OK')) {
                                console.log('Welcome email sent');
                            } else {
                                console.log('Welcome email sending error');
                            }
                            connection.query(query, [email], function (error, user_results, fields) {
                                if (error) throw error;
                                if (results.rows.length > 0) {
                                    let id = results.rows[0].id;
                                    const checkQuery = `SELECT * FROM ${tenant_table.schemaTableName} WHERE ${tenant_table.tenantname} = $1`;

                                    connection.query(checkQuery, [organization_domain], (error, check_results, fields) => {
                                        if (error) throw error;
                                        if (check_results.rows.length > 0) {
                                            // Update existing row by appending userId to userids array
                                            const existingUserIds = check_results.rows[0].userids;
                                            const updatedUserIds = [...existingUserIds, id];

                                            const updateQuery = `
                                UPDATE ${tenant_table.schemaTableName}
                                SET ${tenant_table.userids} = $1
                                WHERE ${tenant_table.tenantname} = $2
                                RETURNING ${tenant_table.tenantid}
                                `;

                                            const updateValues = [updatedUserIds, organization_domain];

                                            connection.query(updateQuery, updateValues, (updateError, update_results, updateFields) => {
                                                if (updateError) throw updateError;
                                                // Handle the rest of your logic here
                                            });
                                        } else {
                                            // Insert a new row with the given data
                                            const insertQuery = `
                                INSERT INTO ${tenant_table.schemaTableName} (
                                ${tenant_table.tenantname},
                                ${tenant_table.userids},
                                ${tenant_table.firstuserid},
                                ${tenant_table.firsttimeregdate},
                                ${tenant_table.createddate}
                                ) VALUES ($1, ARRAY[$2]::text[], $3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) RETURNING ${tenant_table.tenantid}`;

                                            const insertValues = [
                                                organization_domain,
                                                id,
                                                id,
                                            ];

                                            connection.query(insertQuery, insertValues, (insertError, insert_results, insertFields) => {
                                                if (insertError) throw insertError;
                                                // Handle the rest of your logic here
                                            });
                                        }
                                    });
                                    const chat_query = `INSERT INTO ${chat_table.schemaTableName} (${chat_table.chat_name}, ${chat_table.user_id}, ${chat_table.is_deleted}) VALUES ($1, $2, $3) RETURNING ${chat_table.id}`
                                    connection.query(chat_query, ['New Chat', results.rows[0].id, 0], (error, chat_results, fields) => {
                                        // console.log(results)
                                        if (error) throw error;
                                        res.send({ status: 'success', data: user_results.rows[0] })
                                    })
                                }
                            })
                        })
                        .catch(sendMailError => {
                            console.error('Error sending Welcome email:', sendMailError);
                        });
                }
            })
        }

    });
}

export const register = async (req, res) => {
    const { username, email, password, organization_name, organization_domain, name, redirectPath, app, role } = req.body;

    try {
        // Fetch organization ID
        const org_id = await new Promise((resolve, reject) => {
            const queryOrg = `SELECT * FROM ${organisation_table.schemaTableName} WHERE ${organisation_table.organisation_name} = $1`;
            connection.query(queryOrg, [organization_domain], (error, results) => {
                if (error) return reject(error);
                if (results.rows.length > 0) {
                    resolve(results.rows[0].organisation_id);
                } else {
                    resolve(null); // No organization found
                }
            });
        });

        // Check if the user already exists
        const userExists = await new Promise((resolve, reject) => {
            const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1`;
            connection.query(query, [email], (error, results) => {
                if (error) return reject(error);
                resolve(results.rows);
            });
        });

        if (userExists.length > 0) {
            // If the email is already registered
            console.log('email exists');
            return res.send({ status: 'error', data: userExists, message: 'Email already exists, Please Login' });
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        // Insert the new user into the users table
        const users_results = await new Promise((resolve, reject) => {
            const query2 = `INSERT INTO ${users_table.schemaTableName} (${users_table.username}, ${users_table.email}, ${users_table.password}, ${users_table.organization_name}, ${users_table.organization_domain}, ${users_table.name}, ${users_table.organisation_id}, ${users_table.role}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING ${users_table.id}`;
            connection.query(query2, [username, email, hashedPassword, organization_name, organization_domain, name, org_id, role || "Admin"], (error, results) => {
                if (error) return reject(error);
                resolve(results.rows[0]); // Return inserted user row
            });
        });

        const userId = users_results.id;
        const code = verificationCode(16); // Generate a verification code

        // Update verification code for the user and send a verification email
        await new Promise((resolve, reject) => {
            const verification_query = `UPDATE ${users_table.schemaTableName} SET ${users_table.verification_code} = $1 WHERE ${users_table.email} = $2`;
            connection.query(verification_query, [code, email], async (error, verification_results) => {
                if (error) return reject(error);
                const mail = await sendMail(userId, code, email, 'verification', redirectPath, app);
                if (mail.response.includes('250 OK')) {
                    console.log('verification email sent');
                } else {
                    console.log('verification email sending error');
                }
                resolve();
            });
        });
        if (app.includes("onboard.icustomer") && !org_id) {
            console.log("Organization not found, proceeding to onboard icustomer...");

            const approvalData = {
                user_id: userId,
                plan_id: "c7206154-492f-481f-bf64-71935a8dbb9c",
                organisation_name: organization_domain,
                plan_type: "Freemium"
            };

            // Call approveAppRequest
            await approveAppRequest({ body: approvalData }, res);

            // After approveAppRequest, send success response
            return res.send({ status: 'success', message: 'Registration successful and organization onboarding completed' });
        }
        // If everything succeeds, send a success response
        res.send({ status: 'success', message: 'Registration successful and verification email sent' });

    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).send({ status: 'error', message: 'An error occurred during registration' });
    }
};

export const leadsUpdate = async (req, res) => {
    var { user_id } = req.body;
    const query = `SELECT ${users_table.email} FROM ${users_table.schemaTableName} WHERE ${users_table.id} =$1`
    connection.query(query, [user_id], function (error, results, fields) {
        console.log(results);
        if (error) throw error;
        if (results) {
            sendMail("id", "code", results.rows[0].email, 'leadsUpdate')
                .then(mail => {
                    if (mail.response.includes('250 OK')) {
                        console.log('Welcome email sent');
                    } else {
                        console.log('Welcome email sending error');
                    }
                    res.send({ status: 'success', message: 'Mail sent successfully' });
                })
                .catch(sendMailError => {
                    console.error('Error sending Welcome email:', sendMailError);
                    res.send({ status: 'error', message: 'Error sending mail' });

                });
        }
    })
}

export const enrichmentUpdate = async (req, res) => {
    var { user_id, session_id } = req.body;
    const query = `SELECT ${users_table.email} FROM ${users_table.schemaTableName} WHERE ${users_table.id} =$1`
    connection.query(query, [user_id], function (error, results, fields) {
        console.log(results);
        if (error) throw error;
        if (results) {
            sendMail("id", session_id, results.rows[0].email, 'enrichmentUpdate')
                .then(mail => {
                    if (mail.response.includes('250 OK')) {
                        console.log('Welcome email sent');
                    } else {
                        console.log('Welcome email sending error');
                    }
                    res.send({ status: 'success', message: 'Mail sent successfully' });
                })
                .catch(sendMailError => {
                    console.error('Error sending Welcome email:', sendMailError);
                    res.send({ status: 'error', message: 'Error sending mail' });

                });
        }
    })
}
export const SendChatReportEmailTrigger = async (req, res) => {
    var { receiverEmails, senderName, message } = req.body;
    // var {status} = req.query;
    // console.log(status, "details from API")
    sendChatMail(receiverEmails, senderName, message)
        .then(mail => {
            if (mail.response.includes('250 OK')) {
                console.log('SendChatReport email sent');
            } else {
                console.log('SendChatReport email sending error');
            }
            res.send({ status: 'success', message: 'Mail sent successfully' });
        })
        .catch(sendMailError => {
            console.error('Error sending SendChatReport email:', sendMailError);
            res.send({ status: 'error', message: 'Error sending mail' });

        });
}
export const bioOracleEmailTrigger = async (req, res) => {
    var { user_id, message } = req.body;
    var { status } = req.query;
    console.log(status, "details from API")
    const query = `SELECT ${users_table.email} FROM ${users_table.schemaTableName} WHERE ${users_table.id} =$1`
    connection.query(query, [user_id], function (error, results, fields) {
        console.log(results);
        if (error) throw error;
        if (results) {
            sendMail("id", "code", results.rows[0].email, status == "success" ? 'filesProcessed' : 'bioOracleError', message)
                .then(mail => {
                    if (mail.response.includes('250 OK')) {
                        console.log('BioOracle email sent');
                    } else {
                        console.log('BioOracle email sending error');
                    }
                    res.send({ status: 'success', message: 'Mail sent successfully' });
                })
                .catch(sendMailError => {
                    console.error('Error sending BioOracle email:', sendMailError);
                    res.send({ status: 'error', message: 'Error sending mail' });

                });
        }
    })
}
export const verifyUser = async (req, res) => {
    var { verification_code, user_id, app } = req.body;
    console.log(verification_code);
    console.log(user_id);
    console.log(app, "13633333333");
    const query = `UPDATE ${users_table.schemaTableName} SET ${users_table.verification_code} =$1, ${users_table.verify} = $2 WHERE ${users_table.verification_code} =$3 AND ${users_table.id} =$4 RETURNING ${users_table.email}`
    connection.query(query, ['verified', 1, verification_code, user_id], function (error, results, fields) {
        console.log(results);
        if (error) throw error;
        if (results) {
            res.send({ status: 'success', message: 'Verified Successfully' });
            updateMemberInvite(results.rows[0].email)
            sendMail("id", "code", results.rows[0].email, 'welcome', null, app)
                .then(mail => {
                    if (mail.response.includes('250 OK')) {
                        console.log('Welcome email sent');
                    } else {
                        console.log('Welcome email sending error');
                    }
                })
                .catch(sendMailError => {
                    console.error('Error sending Welcome email:', sendMailError);
                });

        } else {
            res.send({ status: 'error', message: 'Verification code expired' });
        }
    })
}

export const forgotPassword = async (req, res) => {
    const email = req.body.email;
    const reset_code = verificationCode(16);
    console.log('password reset')
    const query = `UPDATE ${users_table.schemaTableName} SET ${users_table.passwod_reset_token}=$1 WHERE ${users_table.email} = $2 RETURNING *`
    connection.query(query, [reset_code, email], async function (error, results) {
        console.log('password reset code inserting in users table')
        if (error) throw error;
        if (results.rowCount > 0) {
            console.log('password reset code inserted in users table')
            const id = results.rows[0].id
            let mail = await sendMail(results.rows[0].id, reset_code, email, 'passwordReset');
            if (mail.response.includes('250 Ok') || mail.response.includes('250 2.0.0 Ok')) {
                console.log('password reset email sent successfully')
                res.send({ status: "success", message: "Password reset link sent to you email" });
            } else {
                console.log('password reset email sending failed', mail.response)
                res.send({ status: "error", message: "Valid Emails will be sent Link!" });
            }
        } else {
            console.log('email not found')
            res.send({ status: "error", message: 'Password Reset Link will be sent to valid Emails!' });
        }
    })
}

// export const resetPassword = async (req, res) => {
//     const { reset_code, user_id, password } = req.body;
//     console.log(reset_code);
//     console.log(user_id);
//     console.log(password);
//     const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.id}=$1 AND ${users_table.passwod_reset_token} = $2`
//     console.log(query);
//     let user = await connection.query(query, [user_id, reset_code]);
//     console.clear();
//     // console.log(user);
//     console.table({
//         password: password,
//         user_password: user.rows[0].password,
//         validation: levenshteinEditDistance(password, user.rows[0].password),
//         result: levenshteinEditDistance(password, user.rows[0].password) > 3,
//         query: "UPDATE sfdc.users SET password=" + password + " AND passwod_reset_token=" + 0 + " WHERE id=" + user_id
//     });
//     if (levenshteinEditDistance(password, user.rows[0].password) > 3) {
//         const query2 = `UPDATE ${users_table.schemaTableName} SET ${users_table.password} =$1, ${users_table.passwod_reset_token} = $2 WHERE ${users_table.id} = $3`
//         connection.query(query2, [password, 0, user_id], function (error, results) {
//             if (error) throw error;
//             if (results) {
//                 console.log(results)
//                 res.send({ status: 'success', message: 'Password updated successfully!' })
//             }
//         })
//     } else {
//         res.send({ status: "error", code: 'old password', message: "New Password should not be similar to current password, please try again" })
//     }
// }

export const resetPassword = async (req, res) => {
    try {
        const { reset_code, user_id, password } = req.body;

        // Input validation
        if (!reset_code || !user_id || !password) {
            return res.status(400).send({
                status: 'error',
                message: 'Missing required fields'
            });
        }

        // Get user information
        const query = `SELECT * FROM ${users_table.schemaTableName} 
            WHERE ${users_table.id}=$1 AND ${users_table.passwod_reset_token} = $2`;
        
        let user = await connection.query(query, [user_id, reset_code]);

        // Check if user exists and reset token is valid
        if (!user.rows || user.rows.length === 0) {
            return res.status(400).send({
                status: 'error',
                message: 'Invalid reset code or user ID'
            });
        }

        // Handle password similarity check only if current password exists
        if (user.rows[0].password) {
            const similarity = await bcrypt.compare(password, user?.rows?.[0]?.password)
            // const similarity = levenshteinEditDistance(password, user.rows[0].password);
            if (similarity) {
                return res.send({
                    status: "error",
                    code: 'old password',
                    message: "New Password should not be similar to current password, please try again"
                });
            }
        }

        // Update password and reset token
        const query2 = `UPDATE ${users_table.schemaTableName} 
            SET ${users_table.password} = $1, 
                ${users_table.passwod_reset_token} = $2 
            WHERE ${users_table.id} = $3
            RETURNING id`;  // Return id to confirm update

        const result = await connection.query(query2, [password, 0, user_id]);

        if (result.rows && result.rows.length > 0) {
            return res.send({
                status: 'success',
                message: 'Password updated successfully!'
            });
        } else {
            throw new Error('Password update failed');
        }

    } catch (error) {
        console.error('Password reset error:', error);
        return res.status(500).send({
            status: 'error',
            message: 'An error occurred while resetting the password'
        });
    }
};

export const changeUserType = async (req, res) => {
    const { userID } = req.body;
    const query = `UPDATE ${users_table.schemaTableName} SET ${users_table.usertype} = 'premium' WHERE ${users_table.id} = $1`;

    connection.query(query, [userID], function (error, results) {
        if (error) {
            res.status(500).json({ message: 'Error changing user type' });
            console.log(error, "asdasda");
        } else {
            res.send({ status: 'success', data: "Updated" });
            console.log(results);
        }
    });
};

export const userStatus = async (req, res) => {
    const { userid } = req.body;

    const query = `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.id} = $1`;
    connection.query(query, [userid], function (error, results) {
        if (error) {
            console.error("Error getting user:", error);
            res.status(500).json({ message: 'Error getting user' });
        } else {
            if (results.rows.length > 0) {
                res.json({ status: 'success', data: 'User exists' });
            } else {
                res.status(200).json({ status: 'failed', message: 'User does not exist' });
            }
        }
    });
};


export default router
