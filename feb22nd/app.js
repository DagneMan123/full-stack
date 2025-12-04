const mysql = require("mysql");
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

var app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Start server
app.listen(3001, () => console.log("Server running on port 3001"));

// MySQL Connection
var mysqlConnection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "feb22nd"
});

// Connect to MySQL
mysqlConnection.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to MySQL database as id ' + mysqlConnection.threadId);
    
    // Create users table if not exists
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            fullName VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            phone VARCHAR(20),
            age INT,
            country VARCHAR(100) NOT NULL,
            gender VARCHAR(10),
            message TEXT,
            terms BOOLEAN NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
    mysqlConnection.query(createTableQuery, (err, results) => {
        if (err) {
            console.error('Error creating table: ' + err);
        } else {
            console.log('Users table ready');
        }
    });
});

// Routes

// Health check route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server is running on port 3001",
        database: "Connected to MySQL"
    });
});

// Check email availability
app.get("/check-email/:email", (req, res) => {
    const email = req.params.email;
    
    const query = "SELECT id FROM users WHERE email = ?";
    
    mysqlConnection.query(query, [email], (err, results) => {
        if (err) {
            console.error('Database error: ' + err);
            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }
        
        if (results.length > 0) {
            return res.json({
                success: false,
                available: false,
                message: "Email already exists"
            });
        }
        
        res.json({
            success: true,
            available: true,
            message: "Email is available"
        });
    });
});

// POST route for user registration
app.post("/register", (req, res) => {
    const { fullName, email, phone, age, country, gender, message, terms } = req.body;
    
    // Validation
    if (!fullName || !email || !country || !terms) {
        return res.status(400).json({
            success: false,
            message: "All required fields must be filled"
        });
    }
    
    // Check if email already exists first
    const checkEmailQuery = "SELECT id FROM users WHERE email = ?";
    mysqlConnection.query(checkEmailQuery, [email], (err, results) => {
        if (err) {
            console.error('Database error: ' + err);
            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }
        
        if (results.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }
        
        // Insert new user
        const insertQuery = `
            INSERT INTO users (fullName, email, phone, age, country, gender, message, terms) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        mysqlConnection.query(
            insertQuery,
            [fullName, email, phone, age, country, gender, message, terms],
            (err, results) => {
                if (err) {
                    console.error('Database error: ' + err);
                    return res.status(500).json({
                        success: false,
                        message: "Database error"
                    });
                }
                
                res.status(201).json({
                    success: true,
                    message: "User registered successfully",
                    userId: results.insertId
                });
            }
        );
    });
});

// GET route to fetch all users
app.get("/users", (req, res) => {
    const query = "SELECT * FROM users ORDER BY created_at DESC";
    
    mysqlConnection.query(query, (err, results) => {
        if (err) {
            console.error('Database error: ' + err);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch users"
            });
        }
        
        res.json({
            success: true,
            users: results
        });
    });
});

// GET route to fetch single user by ID
app.get("/users/:id", (req, res) => {
    const userId = req.params.id;
    const query = "SELECT * FROM users WHERE id = ?";
    
    mysqlConnection.query(query, [userId], (err, results) => {
        if (err) {
            console.error('Database error: ' + err);
            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }
        
        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        res.json({
            success: true,
            user: results[0]
        });
    });
});

// PUT route to update user
app.put("/users/:id", (req, res) => {
    const userId = req.params.id;
    const { fullName, email, phone, age, country, gender, message } = req.body;
    
    // Check if email is being changed and if it already exists
    if (email) {
        const checkEmailQuery = "SELECT id FROM users WHERE email = ? AND id != ?";
        mysqlConnection.query(checkEmailQuery, [email, userId], (err, results) => {
            if (err) {
                console.error('Database error: ' + err);
                return res.status(500).json({
                    success: false,
                    message: "Database error"
                });
            }
            
            if (results.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: "Email already exists"
                });
            }
            
            // Continue with update if email is available
            updateUser();
        });
    } else {
        updateUser();
    }
    
    function updateUser() {
        const updateQuery = `
            UPDATE users 
            SET fullName = ?, email = ?, phone = ?, age = ?, country = ?, gender = ?, message = ?
            WHERE id = ?
        `;
        
        mysqlConnection.query(
            updateQuery,
            [fullName, email, phone, age, country, gender, message, userId],
            (err, results) => {
                if (err) {
                    console.error('Database error: ' + err);
                    return res.status(500).json({
                        success: false,
                        message: "Failed to update user"
                    });
                }
                
                if (results.affectedRows === 0) {
                    return res.status(404).json({
                        success: false,
                        message: "User not found"
                    });
                }
                
                res.json({
                    success: true,
                    message: "User updated successfully"
                });
            }
        );
    }
});

// DELETE route to delete user
app.delete("/users/:id", (req, res) => {
    const userId = req.params.id;
    const query = "DELETE FROM users WHERE id = ?";
    
    mysqlConnection.query(query, [userId], (err, results) => {
        if (err) {
            console.error('Database error: ' + err);
            return res.status(500).json({
                success: false,
                message: "Failed to delete user"
            });
        }
        
        if (results.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        res.json({
            success: true,
            message: "User deleted successfully"
        });
    });
});

// Handle MySQL connection errors
mysqlConnection.on('error', (err) => {
    console.error('MySQL error: ' + err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log('Reconnecting to MySQL...');
        mysqlConnection.connect();
    }
});

module.exports = app;