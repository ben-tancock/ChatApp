// const sql = require('mssql');

// // backend/server.js
// const express = require("express");
// const cors = require("cors");
// const usersRoutes = require("./routes/usrmst");

// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/users", usersRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



// const config = {
//     server: 'localhost', // Replace with your instance name
//     user: 'test',
//     password: 'pa55w0rd',
//     database: 'ReactDatabase',
//     options: {
//         encrypt: false,
//         trustServerCertificate: true
//     },
//     port: 1433
// };


// async function connectAndQuery() {
//     try {
// 		console.log("TEST");
//         // connect to database
//         const pool = await sql.connect(config);
        
//         // run a simple query
//         const result = await pool.request().query('SELECT * FROM USRMST');
        
//         console.log('Query Results:', result.recordset);

//         // close the connection
//         await sql.close();
//     } catch (err) {
//         console.error('SQL error', err);
//     }
// }

// connectAndQuery();

const sql = require('mssql');
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const fs = require('fs');
const path = require('path');

const FOLDERS_PATH = path.join(process.cwd(), '../react-app/src/app/components/FileStructure/Folders');
console.log("test!!!!");
console.log(FOLDERS_PATH);

const entries = fs.readdirSync(FOLDERS_PATH, { withFileTypes: true });

const folders = entries
  .filter((entry) => entry.isDirectory()) // Only include directories
  .map((folder) => folder.name); // Get folder names

console.log(folders);

// export default function handler(req, res) {
//   const entries = fs.readdirSync(FOLDERS_PATH, { withFileTypes: true });

//   const folders = entries
//     .filter((entry) => entry.isDirectory()) // Only include directories
//     .map((folder) => folder.name); // Get folder names

//   res.status(200).json({ folders });
// }


const app = express();
app.use(cors());
app.use(express.json());

const config = {
    server: 'localhost', // Replace with your instance name
    user: 'test',
    password: 'pa55w0rd',
    database: 'ReactDatabase',
    options: {
        encrypt: false,
        trustServerCertificate: true
    },
    port: 1433
};

let pool; // Declare the connection pool globally

// Initialize the database connection
async function initializeDatabase() {
    try {
        console.log("Connecting to the database...");
        pool = await sql.connect(config);
        console.log("Database connected successfully!");
    } catch (err) {
        console.error("Database connection failed:", err);
        process.exit(1); // Exit the process if the database connection fails
    }
}

// Example route to query the database
app.get("/api/users", async (req, res) => {
    try {
        const result = await pool.request().query("SELECT * FROM USRMST");
        res.json(result.recordset);
    } catch (err) {
        console.error("SQL query error:", err);
        res.status(500).json({ error: "Database query failed" });
    }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    await initializeDatabase(); // Initialize the database connection when the server starts
});