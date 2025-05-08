const sql = require('mssql');







// const sql2 = require('mssql/msnodesqlv8');
// const sql = require('mssql/msnodesqlv8');

// SQL Server config object
// const config = {
//     user: '',
//     password: '',
//     server: 'localhost',           // or 'localhost\\SQLEXPRESS' if using a named instance
//     database: 'ReactDatabase',
//     options: {
//         encrypt: false,            // use true if connecting to Azure or using SSL
//         trustServerCertificate: true // useful for local dev with self-signed certs
//     }
// };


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

// const config = {
//   server: 'localhost\\SQLEXPRESS',
//   database: 'ReactDatabase',
//   driver: 'msnodesqlv8',
//   options: {
//     trustedConnection: true
//   }
// };

// sql2.connect(config)
//   .then(pool => {
//     return pool.request().query('SELECT * FROM USRMST');
//   })
//   .then(result => {
//     console.dir(result);
//   })
//   .catch(err => {
//     console.error('SQL error', err);
//   });


async function connectAndQuery() {
    try {
		console.log("TEST");
        // connect to database
        const pool = await sql.connect(config);
        
        // run a simple query
        const result = await pool.request().query('SELECT * FROM USRMST');
        
        console.log('Query Results:', result.recordset);

        // close the connection
        await sql.close();
    } catch (err) {
        console.error('SQL error', err);
    }
}

connectAndQuery();