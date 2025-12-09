import express, { request, response } from "express";
import { connection } from "../connection/pg.js";
import { findUserByEmail } from "./controller.js";
import { transporter } from "./controller.js";
import s3 from "../connection/s3config.js"
import { users_table, fleads_table, invite_member_table, tenant_table, user_auth_table } from "../environments/tableConfig.js";
import axios from "axios";
import fs from 'fs/promises';
import Handlebars from 'handlebars';
import { baseURL, emailImgLink } from "../environments/environment.js";

const router = express.Router();
export const uploadLogo = async (req, res) => {
    try {
        const { organizationDomain } = req.body;

        const key = `${organizationDomain}.png`;

        const params = {
            Bucket: "icusotmerorganisationlogo",
            Key: key,
        };
        console.log("PARAMS:", params);
        const uploadURL = await s3.getSignedUrlPromise("putObject", params);

        res.json({ uploadURL });
    } catch (err) {
        console.error("Error generating pre-signed URL:", err);
        res.status(500).json({ error: "Failed to generate pre-signed URL" });
    }
};
export const readLogo = async (req, res) => {
    try {
        const { organizationDomain } = req.body;

        const key = `${organizationDomain}.png`;

        const params = {
            Bucket: "icusotmerorganisationlogo",
            Key: key,
        };

        const data = await s3.getObject(params).promise();

        if (!data.Body) {
            return res.status(404).json({ error: "Image not found." });
        }

        const base64ImageData = data.Body.toString("base64");
        res.json({ imageData: base64ImageData });
    } catch (err) {
        console.error("Error reading image from S3:", err);
        res.status(500).json({ error: "Failed to read image from S3" });
    }
};


function sendEmail(mailData) {
    return new Promise(function (myResolve, myReject) {

        try {
            const sendemail = transporter.sendMail(mailData);
            myResolve(sendemail);
        } catch (error) {
            myReject(error);
        }
        // transporter.sendMail(mailData, (err, info) => {
        //     if(err) myReject(err);
        //     if(info){
        //         myResolve(info);
        //     };
        // })
    });
}
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  
  function formatNameFromEmail(email) {
    const [namePart] = email.split('@');
    const nameParts = namePart.split('.');
  
    if (nameParts.length === 2) {
      return `${capitalizeFirstLetter(nameParts[0])} ${capitalizeFirstLetter(nameParts[1])}`;
    }
    return capitalizeFirstLetter(nameParts[0]);
  }
  export async function generateInviteTemplate(receiverEmails, sendersEmail, invitation_id) {
    const userName = formatNameFromEmail(receiverEmails);
    const invited_by = formatNameFromEmail(sendersEmail)
    try {
      const templateSource = await fs.readFile('emailTemplates/inviteTemplate.hbs', 'utf8');
      const template = Handlebars.compile(templateSource);
      const emailContent = template({
        userName: userName,
        invited_by: invited_by,
        logoUrl: emailImgLink,
        app: `${baseURL}/sign-up?invitation=${invitation_id}`
      });
  
      return emailContent;
    } catch (error) {
      console.error('Error reading or compiling email template:', error);
      throw error;
    }
  }
  function sendMultipleMail(emailInvitationMap, invited_by) {
    var mailResponse = [];
    return new Promise(async function (myResolve, myReject) {
        var i = 0;
        try {
            for (const { email, invitation_id } of emailInvitationMap) {

                let existingUser = await findUserByEmail(email);

                if (!existingUser) {
                    const template = await generateInviteTemplate(email, invited_by, invitation_id);
                    const fromEmail = 'noreply@icustomer.ai';
                    const toEmail = email;
                    var inviteMail = await sendEmail({
                        from: fromEmail,
                        to: toEmail,
                        bcc: ['rohan@icustomer.ai'],
                        subject: 'Invitation to Join iCustomer',
                        text: '',
                        html: template
                    });
                    mailResponse.push(inviteMail);
                } else {
                    myResolve({ code: 'Exists', status: 'error', message: 'User with email ' + email + ' already exists' });
                }
                i++;
                if (i === emailInvitationMap.length) {
                    myResolve(mailResponse);
                }
            }
        } catch (error) {
            myResolve(error);
        }
    });
}

export const getUserSetting = (request, response) => {
    const { userID } = request.body;
    const query = `SELECT ${users_table.email}, ${users_table.organization_name}, ${users_table.organization_country}, ${users_table.organization_domain}, ${users_table.name}, ${users_table.role}, ${users_table.plan}, ${users_table.google_id}, ${users_table.usertype} FROM ${users_table.schemaTableName} WHERE ${users_table.id} = $1`;

    connection.query(query, [userID], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results.rows
            })
        } else {
            response.send({
                status: "error",
                data: 'No user found'
            })
        }
    })

}

export const getUserApi = (request, response) => {
    const user = request.user;
    const query = `SELECT ${user_auth_table.oauth_token} FROM ${user_auth_table.schemaTableName} WHERE ${user_auth_table.user_id}=$1`;

    connection.query(query, [user.id], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results.rows[0].oauth_token
            })
        } else {
            response.send({
                status: "error",
                data: 'No user found'
            })
        }
    })

}

export const updateMemberInvite = async (email_id) => {
    const query = `UPDATE ${invite_member_table.schemaTableName} SET ${invite_member_table.accepted} =$1 WHERE ${invite_member_table.email} = $2`
    connection.query(query, [true, email_id], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            console.log("Invite Table updated");
            
        } else {
            console.log("Invite table didn't update");           
        }
    });
}

export const getInvitedMemberData = async (request, response) => {
    const { organisation_id } = request.body;
    const query = `
        SELECT 
            COALESCE(${invite_member_table.schemaTableName}.${invite_member_table.email}, ${users_table.schemaTableName}.${users_table.email}) AS email, 
            ${invite_member_table.schemaTableName}.${invite_member_table.role},
            ${invite_member_table.schemaTableName}.${invite_member_table.accepted},
            COALESCE(
                ${invite_member_table.schemaTableName}.${invite_member_table.created_date}, 
                ${users_table.schemaTableName}."${users_table.createdDate}"
            ) AS final_created_date
        FROM ${invite_member_table.schemaTableName}
        FULL OUTER JOIN ${users_table.schemaTableName} 
        ON ${invite_member_table.schemaTableName}.${invite_member_table.email} = ${users_table.schemaTableName}.${users_table.email}
        WHERE ${invite_member_table.schemaTableName}.${invite_member_table.organisation_id} = $1
        OR ${users_table.schemaTableName}.${users_table.organisation_id} = $1
        ORDER BY final_created_date DESC;
    `;
    connection.query(query, [organisation_id], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results.rows
            })
        } else {
            response.send({
                status: "error"
            })          
        }
    });
}

export const updateOrganizations = async (request, response) => {
    const { OrganizationName, OrganizationCountry, userID } = request.body;
    const query = `UPDATE ${users_table.schemaTableName} SET ${users_table.organization_name} =$1, ${users_table.organization_country} =$2 WHERE ${users_table.id} = $3`
    connection.query(query, [OrganizationName, OrganizationCountry, userID], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results
            })
        } else {
            response.send({
                status: "error",
                data: 'No user found'
            })
        }
    });
}

export const updateUser = (request, response) => {
    const { name, userID } = request.body;
    
    // Input validation
    if (!name || typeof name !== 'string') {
        return response.send({
            status: "error",
            message: "Name is required and must be a string"
        });
    }

    if (name.length < 2 || name.length > 50) {
        return response.send({
            status: "error",
            message: "Name must be between 2 and 50 characters"
        });
    }
    if (!/^[a-zA-Z\s|]+$/.test(name)) {
        return response.send({
            status: "error",
            message: "Name can only contain letters, spaces, and the pipe (|) character"
        });
    }
    // Check if user is updating their own profile
    if (userID !== request.user.id) {
        return response.status(403).send({
            status: "error",
            message: "Unauthorized user"
        });
    }

    const query = `UPDATE ${users_table.schemaTableName} SET ${users_table.name} =$1 WHERE ${users_table.id}=$2`
    connection.query(query, [name, userID], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results
            });
        } else {
            response.send({
                status: "error",
                data: 'No user found'
            })
        }
    });
}

export const updateRole = (request, response) => {
    const { role, email, created_date } = request.body;

    // Start a transaction
    connection.query('BEGIN', (err) => {
        if (err) {
            return response.status(500).send({ status: "error", data: 'Transaction failed' });
        }

        // First update in users_table
        const userUpdateQuery = `UPDATE ${users_table.schemaTableName} SET ${users_table.role} = $1 WHERE ${users_table.email} = $2`;
        connection.query(userUpdateQuery, [role, email], (error, results) => {
            if (error) {
                return connection.query('ROLLBACK', () => {
                    response.status(500).send({ status: "error", data: 'Failed to update users table' });
                });
            }

            if (results.rowCount === 0) {
                return connection.query('ROLLBACK', () => {
                    response.send({ status: "error", data: 'No user found in users table' });
                });
            }

            // Second update in invite_members table
            const inviteUpdateQuery = `UPDATE ${invite_member_table.schemaTableName} SET ${invite_member_table.role} = $1 WHERE ${invite_member_table.email} = $2`;
            connection.query(inviteUpdateQuery, [role, email], (error, results) => {
                if (error) {
                    return connection.query('ROLLBACK', () => {
                        response.status(500).send({ status: "error", data: 'Failed to update invite_members table' });
                    });
                }

                if (results.rowCount === 0) {
                    // If no record was updated, insert a new record
                    const createQuery = `
                        INSERT INTO ${invite_member_table.schemaTableName} 
                        (${invite_member_table.email}, ${invite_member_table.role}, ${invite_member_table.accepted}, ${invite_member_table.created_date})
                        VALUES ($1, $2, $3, $4)`;
                    
                    connection.query(createQuery, [email, role, true, created_date], (e, _r) => {
                        if (e) {
                            return connection.query('ROLLBACK', () => {
                                response.status(500).send({ status: "error", data: 'Create Query Failed' });
                            });
                        }
                        
                        // Commit transaction
                        connection.query('COMMIT', (commitErr) => {
                            if (commitErr) {
                                return connection.query('ROLLBACK', () => {
                                    response.status(500).send({ status: "error", data: 'Transaction commit failed' });
                                });
                            }
                            response.send({ status: "success", data: 'Role updated or inserted in invite_members table' });
                        });
                    });
                } else {
                    // Commit transaction if update was successful
                    connection.query('COMMIT', (commitErr) => {
                        if (commitErr) {
                            return connection.query('ROLLBACK', () => {
                                response.status(500).send({ status: "error", data: 'Transaction commit failed' });
                            });
                        }
                        response.send({ status: "success", data: 'Role updated successfully in both tables' });
                    });
                }
            });
        });
    });
};

export const updatePlan = (request, response) => {
    const { plan, userID } = request.body;
    const query = `UPDATE ${users_table.schemaTableName} SET ${users_table.plan} =$1 WHERE ${users_table.id}=$2`
    connection.query(query, [plan, userID], function (error, results) {
        if (error) throw error;
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results
            })
        } else {
            response.send({
                status: "error",
                data: 'No user found'
            })
        }
    })
}

export const inviteUser = async (request, response) => {
    let { mailList, invited_by, role, organisation_id } = request.body;
    mailList = mailList.split(',').map(email => email.trim());

    try {
        // Check user existence asynchronously
        const emailChecks = await Promise.all(mailList.map(async email => {
            const user = await findUserByEmail(email);
            console.log(`Checking user for email: ${email}`, user);
            return { email, userExists: !!user };
        }));

        // Filter emails that are not registered users
        const newEmails = emailChecks.filter(({ userExists }) => !userExists).map(({ email }) => email);
        
        if (newEmails.length === 0) {
            return response.send({
                status: "error",
                data: "All users are already registered."
            });
        }

        // Insert only new emails into the database
        const insertPromises = newEmails.map(email => {
            console.log(`Inserting email: ${email}`);
            const query = `INSERT INTO ${invite_member_table.schemaTableName} 
                            (${invite_member_table.email}, ${invite_member_table.invited_by}, ${invite_member_table.role}, ${invite_member_table.organisation_id}) 
                            VALUES ($1, $2, $3, $4) RETURNING ${invite_member_table.invitation_id}, ${invite_member_table.email}`;
            return new Promise((resolve, reject) => {
                connection.query(query, [email, invited_by, role, organisation_id], function (error, results) {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(results.rows[0]);
                    }
                });
            });
        });

        // Wait for all insertions to complete
        const insertResults = await Promise.all(insertPromises);

        // Create a map of email and corresponding invitation_id
        const emailInvitationMap = insertResults.map(result => ({
            email: result[invite_member_table.email],
            invitation_id: result[invite_member_table.invitation_id]
        }));

        // Proceed with sending the emails
        const mailResponse = await sendMultipleMail(emailInvitationMap, invited_by);
        console.log(mailResponse);

        // Handle the mail response
        if (mailResponse.length === newEmails.length) {
            response.send({
                status: "success",
                data: "User invited successfully"
            });
        } else if (mailResponse.responseCode === 550) {
            response.send({
                status: "error",
                data: "No such user with the email " + mailResponse.rejected.toString(),
                message: mailResponse
            });
        } else if (mailResponse.code === 'Exists') {
            response.send({
                status: "error",
                data: mailResponse.message,
            });
        } else {
            response.send({
                status: "error",
                data: "Valid Emails will be sent Invites",
                message: mailResponse
            });
        }

    } catch (error) {
        response.status(500).send({
            status: "error",
            message: "Error inserting user or sending mail",
            error: error.message
        });
    }
};



// FIXME: This is Dummy controller for Demo Purpose, Need Revisiting
export const fetchModels = async (request, response) => {
    const {model_slug} = request.body
    const modelQueries = {
        active_customers_by_size: "SELECT a.account_name AS ACCOUNT_NAME, u.name AS USER_NAME, a.billingstate, a.type, a.lastmodifieddate, a.billingstreet FROM zillasecurity_master.salesforce_account a JOIN zillasecurity_master.salesforce_user u ON a.createdbyid = u.id JOIN zillasecurity_master.salesforce_reports r ON r.ownerid = a.id WHERE a.type = 'Customer' ORDER BY a.account_employees ASC",
        active_customers_by_industry_vertical: "SELECT a.account_name, a.sum_of_won_arr__c, u.name, billingstate, TYPE, u.lastmodifieddate, a.account_employees, a.billingstreet, COUNT(*) AS RowCount FROM zillasecurity_master.salesforce_account as a JOIN zillasecurity_master.salesforce_user as u ON a.createdbyid = u.ID WHERE TYPE = 'Customer' GROUP BY a.account_name, a.sum_of_won_arr__c, u.name, billingstate, TYPE, u.lastmodifieddate, a.account_employees, a.billingstreet, account_industry ORDER BY account_industry ASC;",
        banking_and_finance_customers: "SELECT u.name AS user_name, a.account_name AS account_name, a.billingstate, a.type, a.lastmodifieddate FROM zillasecurity_master.salesforce_account AS a JOIN zillasecurity_master.salesforce_user AS u ON a.createdbyid = u.id WHERE a.type = 'Customer' AND a.account_industry IN ('Banking', 'Finance', 'Financial Services');",
        zillasecurity_customer_data: "SELECT *  FROM zillasecurity_master.salesforce_account where type = 'Customer'",
        talkable_customer_data: "SELECT *  FROM talkable_master.salesforce_account where type = 'Current Customer'",
        icustomer_customer_data: `SELECT 
                                    properties_name as account_name,
                                    properties_website  as account_url,
                                    properties_industry as account_industry,
                                    properties_annualrevenue as account_revenue,
                                    properties_numberofemployees as account_employees,
                                    properties_linkedin_company_page as account_linkedin,
                                    properties_country as account_country
                                FROM 
                                    icustomer_master.hubspot_companies
                                WHERE 
                                    properties_lifecyclestage = 'lead'
                                    AND (properties_annualrevenue IS NOT NULL OR 
                                        properties_recent_deal_amount IS NOT NULL OR 
                                        properties_total_revenue IS NOT NULL)
                                ORDER BY 
                                    properties_annualrevenue DESC NULLS LAST,
                                    properties_recent_deal_amount DESC NULLS LAST,
                                    properties_hubspotscore DESC NULLS LAST     
                                LIMIT 100;`
    }
    const query = modelQueries[model_slug]
    connection.query(query, function (error, results) {
        if (error) throw error;
        // console.log(results)
        if (results.rowCount > 0) {
            response.send({
                status: "success",
                data: results
            })
        } else {
            response.send({
                status: "error",
                data: 'No model Data found'
            })
        }
    })
}

export const fetchCatalogue = async (request, response) => {
    const {table_slug, schema_name} = request.body

    const config = {
        method: 'POST',
        url: 'http://3.236.218.40:8012/object-columns-description',
        data: { schema_name: schema_name, table_name: table_slug },
        headers: {
            accept: 'application/json',
            'token': 'Vr7pXhLbR6wA3yZuQ2eF',
            'Content-Type': 'application/json'
        }
    }
    if (schema_name === 'icustomer'){
        const query = `SELECT * FROM ${schema_name}.column_Description`;
        connection.query(query, function (error, results) {
            if (error) throw error;
            console.log(results)
            if (results.rowCount > 0) {
                response.send({
                    status: "success",
                    data: results.rows.filter(item => item.table === table_slug)

                })
            } else {
                response.send({
                    status: "error",
                    data: 'No model Data found'
                })
            }
        })
    } else {
        const res = await axios.request(config);
    if (res.data) {
        response.send({
            status: "success",
            data: res.data
        })
    } else {
        response.send({
            status: "error",
            data: 'No model Data found'
        })
    }
    }
    
}

export const saveOgraphFields = async (req, res) => {
    const { tenant_id, selected_ograph } = req.body;
    
    try {
        const query = `
            INSERT INTO dev.selected_ograph_fields 
            (tenant_id, ograph_nodes, created_at, updated_at)
            VALUES ($1, $2, NOW(), NOW())
            ON CONFLICT (tenant_id) DO UPDATE
            SET ograph_nodes = $2, updated_at = NOW()
            RETURNING *;
        `;
        
        const values = [tenant_id, selected_ograph];
        
        const result = await connection.query(query, values);
        
        if (result.rows.length > 0) {
            res.status(200).json({
                status: "success",
                message: "Selected fields saved successfully",
                data: result.rows[0]
            });
        } else {
            res.status(400).json({
                status: "error",
                message: "Failed to save selected fields"
            });
        }
    } catch (error) {
        console.error("Error saving selected fields:", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }
};

export const getOgraphFields = async (req, res) => {
    const { tenant_id } = req.body;
    
    try {
        const query = `
            SELECT ograph_nodes
            FROM dev.selected_ograph_fields
            WHERE tenant_id = $1;
        `;
        
        const result = await connection.query(query, [tenant_id]);
        
        if (result.rows.length > 0) {
            res.status(200).json({
                status: "success",
                data: result.rows[0].ograph_nodes
            });
        } else {
            res.status(404).json({
                status: "error",
                message: "No ograph fields found for the given tenant_id"
            });
        }
    } catch (error) {
        console.error("Error fetching ograph fields:", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }
};

export const saveEnrichTemplate = async (req, res) => {
    console.log(req.body);
    const payload = req.body;
    const { entity, selectedoGraph, selectedEnrichDestination, step, id, name, owner, integration, tenant_id } = payload;

    try {
        const query = `
                INSERT INTO dev.enrich_templates 
                (name, owner, integration, entity_type, destination, mapped_fields, tenant_id)
                VALUES ($1, $2, $3, $4, $5, $6, $7)
                ON CONFLICT (id) DO UPDATE
                SET name = $1, owner = $2, integration = $3, entity_type = $4, destination = $5, 
                    mapped_fields = $6, tenant_id = $7
                RETURNING *;
            `;
        const values = [
                name || null,
                owner || null,
                integration || null,
                entity || null,
                selectedEnrichDestination || null,
                selectedoGraph || null,
                tenant_id || null
            ];

        const result = await connection.query(query, values);

        if (result.rows.length > 0) {
            res.status(200).json({
                status: "success",
                message: step ? "Enrich template draft saved successfully" : "Enrich template saved successfully",
                data: result.rows[0]
            });
        } else {
            res.status(400).json({
                status: "error",
                message: "Failed to save enrich template"
            });
        }
    } catch (error) {
        console.error("Error saving enrich template:", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }
};

export const editEnrichTemplate = async (req, res) => {
    const { id, name, owner, tenant_id, mapped_fields } = req.body;

    try {
        const query = `
            UPDATE dev.enrich_templates
            SET mapped_fields = $1,
                name = $2,
                owner = $3
            WHERE id = $4 AND tenant_id = $5
            RETURNING *
        `;

        const values = [
            mapped_fields || null,
            name || null,
            owner || null,
            id,
            tenant_id || null
        ];

        const result = await connection.query(query, values);

        if (result.rows.length > 0) {
            res.status(200).json({
                status: "success",
                message: "Enrich template updated successfully",
                data: result.rows[0]
            });
        } else {
            res.status(400).json({
                status: "error",
                message: "Failed to update enrich template"
            });
        }
        
    } catch (error) {
        console.error("Error updating enrich template:", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }
}

export const getEnrichTemplateData = async (req, res) => {
    const {tenant_id} = req.body

    try{
        const query = `
            SELECT id, name, owner, created_at, integration, destination, mapped_fields FROM dev.enrich_templates
            WHERE tenant_id = $1
        `;
        const values = [tenant_id]

        const result = await connection.query(query, values);

        if (result.rows.length > 0) {
            res.status(200).json({
                status: "success",
                message: "Enrich Templates Fetched Successfully",
                data: result.rows
            });
        } else {
            res.status(400).json({
                status: "error",
                message: "Failed to fetch enrich templates"
            });
        }
    } catch (error) {
        console.error("Error saving enrich template:", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }

}

export default router;
