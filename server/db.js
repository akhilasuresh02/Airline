import dotenv from "dotenv";
dotenv.config();
import mysql from 'mysql2'

export default new Promise((resolve, reject) => {
  const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS
  });

  connection.connect((err) => {
    if (err) {
      console.error('Error connecting to MySQL:', err);
      reject(err);
      return;
    }
    console.log('Connected to MySQL server!');
    // Create database if it doesn't exist
    connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err, results) => {
      if (err) {
        console.error('Error creating database:', err);
        reject(err);
        return;
      }
      console.log(`Database '${process.env.DB_NAME}' created or already exists.`);
      // Now connect to the specific database
      const dbConnection = mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME
      });
      dbConnection.connect((err) => {
        if (err) {
          console.error('Error connecting to database:', err);
          reject(err);
          return;
        }
        console.log('Connected to MySQL database!');
        resolve(dbConnection);
      });
    });
  });
});
