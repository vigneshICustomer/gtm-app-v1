import { connection } from "../connection/pg.js";

// Convert callback-style query to Promise
export const executeQuery = (query, params) => {
  return new Promise((resolve, reject) => {
    connection.query(query, params, (error, results) => {
      if (error) {
        console.error(error);
        reject(error);
      } else {
        // console.log(results?.rows);
        resolve(results);
      }
    });
  });
};
