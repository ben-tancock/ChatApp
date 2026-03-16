// backend/db.js - SQLite Database Setup
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const bcrypt = require('bcrypt');
const SALT_ROUNDS = 10;

// Create database file in the backend directory
const dbPath = path.join(__dirname, 'chat.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeTables();
  }
});

const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres', 
  password: 'password',
  port: 5432,
});

// Initialize database tables
async function initializeTables() {
  try {
    // Create messages table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL,
        message TEXT NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  
    // Create users table for future features
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // build notify/trigger stuff
    // want to trigger whenever messages change
    await pool.query(`CREATE OR REPLACE FUNCTION notify_messages_change()
      RETURNS trigger AS $$
      BEGIN
        PERFORM pg_notify('messages_changed', '');
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
      
      CREATE OR REPLACE TRIGGER messages_change_trigger
      AFTER INSERT OR UPDATE OR DELETE ON messages
      FOR EACH ROW EXECUTE FUNCTION notify_messages_change();
      `);
    
    console.log('Users table and notify/trigger ready');
  } catch (err){
    console.log("error creating tables: " + err);
  }
}

// Database helper functions
const dbHelpers = {
  // Get all messages
  getMessages: async(limit = 50) => {
    console.log("test get all messages!!!");
    // return new Promise((resolve, reject) => {
    //   const query = `
    //     SELECT id, username, message, timestamp 
    //     FROM messages 
    //     ORDER BY timestamp DESC 
    //     LIMIT $1
    //   `;
    //   db.all(query, [limit], (err, rows) => {
    //     if (err) {
    //       reject(err);
    //     } else {
    //       resolve(rows.reverse()); // Reverse to get chronological order
    //     }
    //   });
    // });
    const query = `
        SELECT id, username, message, timestamp 
        FROM messages 
        ORDER BY timestamp DESC 
        LIMIT $1
      `;
    
    const result = await pool.query(query, [limit]);
    return result.rows;
  },

  // Add a new message
  addMessage: async(username, message) => {
    const query = `INSERT INTO messages (username, message) VALUES ($1, $2)`;
    const result = await pool.query(query, [username, message]);
    return result;
      
    
    // db.run(query, [username, message], function(err) {
    //     if (err) {
    //       reject(err);
    //     } else {
    //       // Return the inserted message with its ID
    //       dbHelpers.getMessageById(this.lastID)
    //         .then(resolve)
    //         .catch(reject);
    //     }
    //   });
  },

  // Add or update user
  addUser: async(username, password) => {
      console.log("TEST ADDUSER");
      const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
      const query = `INSERT INTO users (username, password, last_seen) VALUES ($1, $2, CURRENT_TIMESTAMP)`;
      const result = await pool.query(query, [username, hashedPassword]);
      return result;
  },


  // Get a specific message by ID
  getMessageById: async(id) => {
    const query = `SELECT id, username, message, timestamp FROM messages WHERE id = $1`;
    const result = await pool.query(query);
    return result;
  },

  // check if username exists in the DB
  // returns an object of all user records with matching username, if any are found
  // there should only be 1 user per username, we should implement something when more than 1 are found maybe?
  checkForUser: async(username) => {
    const usernameQuery = `SELECT * FROM users WHERE username = $1`;
    const usernameOccurrences = await pool.query(usernameQuery, [username]);
    console.log("USERNAMEOCCURENCES: " + usernameOccurrences.rows.length);

    return usernameOccurrences;
  },

  // check if password matches for user with username found in the db
  authenticateUser: async(existingUserPassword, newPassword) => {
    console.log("TEST AUTHENTICATION");
  
    const isMatch = await bcrypt.compare(newPassword, existingUserPassword);
    console.log("password match result: " + isMatch);
    return isMatch;
  },


  // Get active users (seen in last hour)
  getActiveUsers: async() => {
      const query = `SELECT username, last_seen FROM users WHERE last_seen > datetime('now', '-1 hour') ORDER BY last_seen DESC`;
      const result = await pool.query(query);
      return result;
  }

}; // END OF DATABASE HELPER METHODS

const setupDatabaseListener = (io) => {
  pool.connect((err, client, release) => {
    client.query("LISTEN messages_changed");
    client.on('notification', (msg) => {
      console.log("notification sent from: " + msg.channel);
      io.emit('messages_updated');
    });
  });
}

// Gracefully close database connection
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

module.exports = { db, dbHelpers, setupDatabaseListener };