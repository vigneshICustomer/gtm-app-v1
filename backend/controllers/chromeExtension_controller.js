import { cetemptable } from "../environments/tableConfig.js";
import { connection } from "../connection/pg.js";

export const findRecord = async (req, res) => {
    const { linkedin_url } = req.body;

    const query = `SELECT date_of_inception, last_updateddate FROM ${cetemptable.schemaTableName} WHERE ${cetemptable.linkedin_url} = $1`;
    const values = [linkedin_url];

    connection.query(query, values, (error, results, fields) => {
        if (error) throw error;
        const queryLength = results?.rows?.length;
        if (queryLength === 0) {
            res.status(200).json({ message: 'Record does not exist', length: queryLength });

        } else {
            // console.log(results?.rows)
            const dateOfInception = results?.rows[0]?.date_of_inception;
            const lastUpdatedDate = results?.rows[0]?.last_updateddate;
            res.status(200).json({ message: 'Record exists', length: queryLength, dateOfInception: dateOfInception, lastUpdatedDate: lastUpdatedDate });
        }
    });
}

export const insertRecord = async (req, res) => {
    const { extracted_details } = req.body;
    // console.log(extracted_details);
    // res.send(extracted_details); 
    const extracted_details_value = extracted_details?.find(item => item?.field === 'extracted_details')?.value;
    const ic_accountid_value = extracted_details?.find(item => item?.field === 'ic_accountid')?.value;
    const account_name_value = extracted_details?.find(item => item?.field === 'account_name')?.value;
    const account_addresscity_value = extracted_details?.find(item => item?.field === 'account_addresscity')?.value;
    const account_addressstate_value = extracted_details?.find(item => item?.field === 'account_addressstate')?.value;
    const account_countryname_value = extracted_details?.find(item => item?.field === 'account_countryname')?.value;
    const job_role_value = extracted_details?.find(item => item?.field === 'job_role')?.value;
    const linkedin_url_value = extracted_details?.find(item => item?.field === 'linkedin_url')?.value;
    const social_profile_title_linkedin_value = extracted_details?.find(item => item?.field === 'social_profile_title_linkedin')?.value;
    const skills_value = extracted_details?.find(item => item?.field === 'skills')?.value;
    const account_linkedin_value = extracted_details?.find(item => item?.field === 'account_linkedin')?.value;
    const previous_companies_value = extracted_details?.find(item => item?.field === 'previous_companies')?.value;
    const date_of_inception_value = new Date(Date.now()).toLocaleString('en-US', { timeZone: 'America/New_York', timeZoneName: 'short' });
    const last_updateddate_value = new Date(Date.now()).toLocaleString('en-US', { timeZone: 'America/New_York', timeZoneName: 'short' });
    const segregated_details_value = extracted_details?.find(item => item?.field === 'segregated_details')?.value;

    const query = `
        INSERT INTO ${cetemptable.schemaTableName} (
            ${cetemptable.extracted_details},
            ${cetemptable.ic_accountid},
            ${cetemptable.account_name},
            ${cetemptable.account_addresscity},
            ${cetemptable.account_addressstate},
            ${cetemptable.account_countryname},
            ${cetemptable.job_role},
            ${cetemptable.linkedin_url},
            ${cetemptable.social_profile_title_linkedin},
            ${cetemptable.skills},
            ${cetemptable.account_linkedin},
            ${cetemptable.previous_companies},
            ${cetemptable.date_of_inception},
            ${cetemptable.last_updateddate},
            ${cetemptable.segregated_details}
        ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15
        ) RETURNING ${cetemptable.ic_accountid}
        `;

    const values = [
        extracted_details_value,
        ic_accountid_value,
        account_name_value,
        account_addresscity_value,
        account_addressstate_value,
        account_countryname_value,
        job_role_value,
        linkedin_url_value,
        social_profile_title_linkedin_value,
        skills_value,
        account_linkedin_value,
        previous_companies_value,
        date_of_inception_value,
        last_updateddate_value,
        segregated_details_value
    ];

    connection.query(query, values, (error, results, fields) => {
        if (error) throw error;
        const newRecordId = results?.rows[0]?.ic_accountid;
        res.status(200).json({ message: 'Record created successfully', id: newRecordId });
    });

}

export const updateRecord = async (req, res) => {
    const { extracted_details } = req.body;
    // console.log(extracted_details);
    // res.send(extracted_details); 
    const linkedin_url_value = extracted_details?.find(item => item?.field === 'linkedin_url')?.value;

    const extracted_details_value = extracted_details?.find(item => item?.field === 'extracted_details')?.value;
    const ic_accountid_value = extracted_details?.find(item => item?.field === 'ic_accountid')?.value;
    const account_name_value = extracted_details?.find(item => item?.field === 'account_name')?.value;
    const account_addresscity_value = extracted_details?.find(item => item?.field === 'account_addresscity')?.value;
    const account_addressstate_value = extracted_details?.find(item => item?.field === 'account_addressstate')?.value;
    const account_countryname_value = extracted_details?.find(item => item?.field === 'account_countryname')?.value;
    const job_role_value = extracted_details?.find(item => item?.field === 'job_role')?.value;
    const social_profile_title_linkedin_value = extracted_details?.find(item => item?.field === 'social_profile_title_linkedin')?.value;
    const skills_value = extracted_details?.find(item => item?.field === 'skills')?.value;
    const account_linkedin_value = extracted_details?.find(item => item?.field === 'account_linkedin')?.value;
    const previous_companies_value = extracted_details?.find(item => item?.field === 'previous_companies')?.value;
    const last_updateddate_value = new Date(Date.now()).toLocaleString('en-US', { timeZone: 'America/New_York', timeZoneName: 'short' });
    const segregated_details_value = extracted_details?.find(item => item?.field === 'segregated_details')?.value;

    const query = `
        UPDATE ${cetemptable.schemaTableName}
        SET
            ${cetemptable.extracted_details} = $1,
            ${cetemptable.ic_accountid} = $2,
            ${cetemptable.account_name} = $3,
            ${cetemptable.account_addresscity} = $4,
            ${cetemptable.account_addressstate} = $5,
            ${cetemptable.account_countryname} = $6,
            ${cetemptable.job_role} = $7,
            ${cetemptable.social_profile_title_linkedin} = $8,
            ${cetemptable.skills} = $9,
            ${cetemptable.account_linkedin} = $10,
            ${cetemptable.previous_companies} = $11,
            ${cetemptable.last_updateddate} = $12,
            ${cetemptable.segregated_details} = $13
        WHERE ${cetemptable.linkedin_url} = $14
        RETURNING ${cetemptable.ic_accountid}
        `;

    const values = [
        extracted_details_value,
        ic_accountid_value,
        account_name_value,
        account_addresscity_value,
        account_addressstate_value,
        account_countryname_value,
        job_role_value,
        social_profile_title_linkedin_value,
        skills_value,
        account_linkedin_value,
        previous_companies_value,
        last_updateddate_value,
        segregated_details_value,
        linkedin_url_value // The value to match the record
    ];

    connection.query(query, values, (error, results, fields) => {
        if (error) throw error;
        const updatedRecordId = results?.rows[0]?.ic_accountid;
        res.status(200).json({ message: 'Record updated successfully', id: updatedRecordId });
    });

} 