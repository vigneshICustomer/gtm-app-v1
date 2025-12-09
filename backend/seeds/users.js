// import { faker } from "@faker-js/faker";
// import { pool } from "../connection/pg_pool.js";

// const seedUsers = async () => {
//   const userData = [];

//   const client = await pool.connect();

//   for (let i = 0; i < 100; i++) {
//     userData.push({
//       email: faker.internet.email(),
//       username: faker.internet.displayName(),
//       name: faker.person.fullName(),
//       password: faker.internet.password(),
//       organisation_id: null,
//       verification_code: "verified",
//       verify: 1,
//     });
//   }
//   try {
//     // Start a transaction
//     await client.query("BEGIN");

//     // Prepare the insert query
//     const insertQuery = `
//     INSERT INTO dev.users (name, username, password, email, organisation_id, verification_code, verify)
//     VALUES
//     ${userData
//       .map(
//         (_, index) =>
//           `($${index * 7 + 1}, $${index * 7 + 2}, $${index * 7 + 3}, $${
//             index * 7 + 4
//           }, $${index * 7 + 5}, $${index * 7 + 6}, $${index * 7 + 7})`
//       )
//       .join(", ")}
//   `;

//     console.log(insertQuery);
//     // // Execute the insert query for each user
//     // for (const user of userData) {
//     //   await client.query(queryText, [
//     //     user.name,
//     //     user.username,
//     //     user.password,
//     //     user.email,
//     //     user.organisation_id,
//     //   ]);
//     // }

//     // Flatten user data into an array of values
//     const values = userData.flatMap((user) => [
//       user.name,
//       user.username,
//       user.password,
//       user.email,
//       user.organisation_id,
//       user.verification_code,
//       user.verify,
//     ]);

//     // Execute the bulk insert query
//     await client.query(insertQuery, values);

//     // Commit the transaction
//     await client.query("COMMIT");
//     console.log(`Inserted ${userData.length} users successfully.`);
//   } catch (error) {
//     // Rollback the transaction in case of error
//     await client.query("ROLLBACK");
//     console.error("Error inserting users:", error);
//   } finally {
//     client.release();
//   }
// };

// (async () => {
//   await seedUsers();
//   await pool.end();
//   console.log("Seeding completed.");
// })();
