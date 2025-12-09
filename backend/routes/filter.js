import express from 'express';
import { connection } from '../connection/pg.js';
import crypto from 'crypto';

const router = express.Router();

router.post('/intent-signals', async (req, res) => {
    try {
        // const { signals, accounts } = req.body;
        
        // For now, just log the received data
        // console.log('Received signals:', signals);
        // console.log('Received accounts:', accounts);

        const query = `
            SELECT
                a.account_name,
                a.account_url,
                a.account_country,
                p.similarity_score
            FROM pinpoint.similarity_score_dc00bad0_9005_400a_8c28_331006916442 as p
            JOIN dev.account as a ON p.ic_accountid = a.ic_accountid
            ORDER BY p.similarity_score DESC
            LIMIT 100
        `;

        const { rows } = await connection.query(query);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching intent signals:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/match-enrich', async (req, res) => {
    try {
        const { contacts } = req.body;

        const transformedContacts = contacts?.map(contact => {
            // Generate email using first name, last name and website
            let email = '';
            if (contact?.first_name && contact?.last_name && contact?.website) {
                const domain = contact?.website?.replace('www.', '');
                email = `${contact?.first_name?.toLowerCase()}.${contact?.last_name?.toLowerCase()}@${domain}`;
            }

            // Prepare email for hashing: lowercase, remove whitespace
            let hashedEmail = '';
            if (email) {
                const cleanEmail = email?.toLowerCase()?.replace(/\s+/g, '');
                hashedEmail = crypto.createHash('sha256')?.update(cleanEmail)?.digest('hex')?.toUpperCase();
            }

            return {
                email: hashedEmail,
                firstname: contact?.first_name || '',
                lastname: contact?.last_name || '',
                jobtitle: contact?.job_title || contact?.original_title || '',
                employeecompany: contact?.company || '',
                country: contact?.country || '',
                googleaid: ''
            };
        });

        res.json(transformedContacts);
    } catch (error) {
        console.error('Error transforming contacts:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


export default router; 