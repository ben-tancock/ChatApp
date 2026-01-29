const sql = require('mssql');
const express = require("express");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");
const { dbHelpers, setupDatabaseListener } = require("./db");
require("dotenv").config();







// Keep your existing API routes for directories (they look useful!)
const fs = require('fs');
const path = require('path');

    // const FOLDERS_PATH = path.join(
    //     process.cwd(),
    //     '../react-app/src/app/components/FileStructure/Folders'
    // );
    // // console.log('test!!!!');
    // // console.log(FOLDERS_PATH);
    
    // const entries = fs.readdirSync(FOLDERS_PATH, { withFileTypes: true });
    
    // // console.log(entries);
    // const folders = entries
    //     .filter((entry) => entry.isDirectory()) // Only include directories
    //     .map((folder) => {
    //         const relativePath = path.relative(
    //             path.join(process.cwd(), '../react-app'),
    //             path.join(FOLDERS_PATH, folder.name)
    //         );
    //         return relativePath.replace(/\\/g, '/'); // Normalize to forward slashes
    //     });

    // // console.log(folders);

const app = express();
app.use(cors());
app.use(express.json());

const swaggerUi = require('swagger-ui-express'); // Add this
const swaggerJsdoc = require('swagger-jsdoc');
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Hello World',
      version: '1.0.0',
    },
  },
  apis: ['./server.js'], // files containing annotations as above
};

const openapiSpecification = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpecification));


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
// async function initializeDatabase() {
//     try {
//         console.log("Connecting to the database...");
//         pool = await sql.connect(config);
//         console.log("Database connected successfully!");
//     } catch (err) {
//         console.error("Database connection failed:", err);
//         process.exit(1); // Exit the process if the database connection fails
//     }
// }

// Example route to query the database


/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     description: Retrieves all users from the USRMST table
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *       500:
 *         description: Database query failed
 */
app.get("/api/users", async (req, res) => {
    try {
        const result = await pool.request().query("SELECT * FROM USRMST");
        res.json(result.recordset);
    } catch (err) {
        console.error("SQL query error:", err);
        res.status(500).json({ error: "Database query failed" });
    }
});


/**
 * @swagger
 * /api/directories:
 *   get:
 *     summary: Get all directories
 *     description: Retrieves all directories from the FileStructure/Folders path
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *       500:
 *         description: Failed to read directories
 */
app.get('/api/directories', async (req, res) => {
    const FOLDERS_PATH = path.join(
        process.cwd(),
        '../react-app/src/app/components/FileStructure/Folders'
    );

    try {
        const entries = fs.readdirSync(FOLDERS_PATH, { withFileTypes: true });
        console.log("entries:", JSON.stringify(entries, null, 2));
        console.log("example entry:", JSON.stringify(entries[0], null, 2));

        const docs = entries.map((folder) => {
					const relativePath = path.relative(
						path.join(process.cwd(), '../react-app'),
						path.join(FOLDERS_PATH, folder.name)
					);
					return relativePath.replace(/\\/g, '/'); // Normalize to forward slashes
        });

        res.json(docs);
    } catch (err) {
        console.error('Error reading directories:', err);
        res.status(500).json({ error: 'Failed to read directories' });
    }
});


/**
 * @swagger
 * /api/directories/{folderName}:
 *   get:
 *     summary: Get directory contents
 *     description: Retrieves contents of a specific directory
 *     parameters:
 *       - in: path
 *         name: folderName
 *         required: true
 *         schema:
 *           type: string
 *         description: Name of the folder to explore
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *       500:
 *         description: Failed to read directories
 */
app.get('/api/directories/:folderName', async (req, res) => {
	const { folderName } = req.params;

	const FOLDERS_PATH = folderName
		? path.join(
				process.cwd(),
				`../react-app/src/app/components/FileStructure/Folders/${folderName}`
		  )
		: path.join(
				process.cwd(),
				'../react-app/src/app/components/FileStructure/Folders'
		  );

	try {
		let entries = [];
		try {
			entries = fs.readdirSync(FOLDERS_PATH, { withFileTypes: true });
		} catch (err) {
			if (err.code === 'ENOENT') {
				console.warn(`Directory not found: ${FOLDERS_PATH}`);
				entries = []; // Return an empty array if the directory doesn't exist
			} else {
				throw err; // Re-throw other errors
			}
		}

        console.log('entries:', JSON.stringify(entries, null, 2));
        console.log('example entry:', JSON.stringify(entries[0], null, 2));

        if(entries.length == 0){
            res.json([])
        } else{
            // if the parent is messingAround, and all it contains is page.jsx, this will return nothing
            // I want it to return any folders or files (just .jsx for now)
            // so how to change this?
            // remove .isDirectory
            const docs = entries.map((folder) => {
                    const relativePath = path.relative(
                        path.join(process.cwd(), '../react-app'),
                        path.join(FOLDERS_PATH, folder.name)
                    );
                    return relativePath.replace(/\\/g, '/'); // Normalize to forward slashes
            });

            console.log('docs:', JSON.stringify(docs, null, 2));
    
            res.json(docs);
        }

	} catch (err) {
		console.error('Error reading directories:', err);
		res.status(500).json({ error: 'Failed to read directories' });
	}
});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 01/05/2026 -- adding socket.io to handle chat-room stuff: need live updates when message database is updated, bi-directional communication, etc. //
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Middleware
// app.use(cors());
// app.use(express.json());

const server = http.createServer(app);

// Setup Socket.io with CORS
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000", // React app URL
    methods: ["GET", "POST"]
  }
});


// Import routes
const messagesRoutes = require("./routes/messages");

// Use routes
app.use("/api/messages", messagesRoutes);

// Setup database listener once (not per connection)
setupDatabaseListener(io);

// setupDatabaseListener will emit 'messages_updated' when
// messages table has update/insert/delete event
// TODO: include logic to check if the cached results we have differ from the "new" ones
// if nothing actually changed (really old message was edited or something) don't update
io.on('messages_updated', async (data) => {
  console.log("TEST messages_updated");
  io.emit("refresh_messages");
});

// Socket.io connection handling
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Join a room (for future multi-room support)
  socket.on("join_room", (data) => {
    const { username, room } = data;
    socket.join(room);
    console.log(`${username} joined room: ${room}`);
    
    // Update user's last seen
    dbHelpers.addUser(username).catch(console.error);
    
    // Notify others in the room
    socket.to(room).emit("user_joined", { 
      username, 
      message: `${username} joined the chat`,
      timestamp: new Date().toISOString()
    });
  });



  // Handle new messages
  socket.on("send_message", async (data) => {
    console.log("TEST SEND MESSAGE!!!" + data);
    try {
      const { username, message} = data;
      console.log("username: " + username);
      console.log("message: " + message);
      
      // Save message to database
      const savedMessage = await dbHelpers.addMessage(username, message);
      
      // Broadcast to all clients in the room (including sender)
      io.to().emit("receive_message", savedMessage);
      
    } catch (error) {
      console.error("Error handling message:", error);
      socket.emit("error", { message: "Failed to send message" });
    }
  });





  // Handle user typing (optional feature)
  socket.on("typing", (data) => {
    socket.to(data.room).emit("user_typing", {
      username: data.username,
      isTyping: data.isTyping
    });
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// end socket.io stuff /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



// Start the server with Socket.io support
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Socket.io enabled for real-time messaging`);
});