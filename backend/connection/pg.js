import pg from 'pg';
import environments from '../environments/environment.js';
import devenvironment from '../environments/dev-environment.js';
import { BigQuery } from '@google-cloud/bigquery';

const { Client } = pg;
let client = new Client();

let connectionConfig = {};
let oGraphConnectionConfig = {};
let serverName = "";

if (process.env.NODE_ENV === 'production') {
    connectionConfig = {
        host     : environments.host,
        user     : environments.user,
        password : environments.password,
        database : environments.database,
        port     : environments.port,
        // ssl: {
        //     rejectUnauthorized: false,
        //   },
    };
    oGraphConnectionConfig = {...connectionConfig, database: environments.ograph_database}
    serverName = "production"
} else {
    connectionConfig = {
        host     : devenvironment.host,
        user     : devenvironment.user,
        password : devenvironment.password,
        database : devenvironment.database,
        port     : devenvironment.port,
        ssl: {
            rejectUnauthorized: false,
          },
    };
    oGraphConnectionConfig = {...connectionConfig, database: devenvironment.ograph_database}
    serverName = "development"
}

export const originalConnection = new Client(connectionConfig);

export const zillaProdConnection = new BigQuery({
    keyFilename: 'connection/zilla.json',
    projectId: 'zilla-data-project'
})
export const reltioProdConnection = new BigQuery({
    keyFilename: 'connection/reltio.json',
    projectId: 'reltio-edw'
})
export const icustomerProdConnection = new BigQuery({
    keyFilename: 'connection/icustomer.json',
    projectId: 'icustomer-warahouse'
})
export const connection = new Proxy(originalConnection, {
    get(target, prop) {
        if (prop === 'query') {
            return async function(...args) {
                const sql = args[0];
                // Check if SQL contains zilla project ID
                if (typeof sql === 'string' && sql.includes('zilla-data-project')) {
                    // Use zillaProdConnection for the query
                    return zillaProdConnection.query(...args);
                }
                else if (typeof sql === 'string' && sql.includes('reltio-edw')) {
                    // Use reltioProdConnection for the query
                    return reltioProdConnection.query(...args);
                }
                else if (typeof sql === 'string' && sql.includes('icustomer-warahouse')) {
                    // Use reltioProdConnection for the query
                    return icustomerProdConnection.query(...args);
                }
                // Use original connection for all other queries
                return target.query.apply(target, args);
            }
        }
        // Return original method for all other properties
        return target[prop];
    }
});


export const oGraphConnection = new Client(oGraphConnectionConfig)

connection.connect((err) => {
    if (err) {
        console.error('Connection error', err.stack, connectionConfig);
    } else {
        console.log('Connected to '+ serverName + ' database');
    }
});

oGraphConnection.connect((err) => {
    if (err) {
        console.error('Connection error', err.stack, connectionConfig);
    } else {
        console.log('Connected to '+ serverName + ' Ograph-database');
    }
});
