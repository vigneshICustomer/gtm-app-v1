import pg from 'pg';
import environments from '../environments/environment.js';
import devenvironment from '../environments/dev-environment.js';

const { Client } = pg
let client = new Client()


export const pool = new pg.Pool({
    host     : environments.host,
    user     : environments.user,
    password : environments.password,
    database : environments.database,
    port     : environments.port
});
