const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");
const booksRoutes = require("./routes/books");
const studentsRoutes = require("./routes/students");
const issuesRoutes = require("./routes/issues");
const dashboardRoutes = require("./routes/dashboard");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/books", booksRoutes);
app.use("/api/students", studentsRoutes);
app.use("/api/issues", issuesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.get("/", (req, res) => {
    res.send("Library Management Backend is Running!");
});

app.get("/test-db", async (req, res) => {
    try {
        const [result] = await db.query("SELECT VERSION() AS version");

        res.json({
            message: "Database connected successfully!",
            version: result[0].version
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});


const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

db.getConnection()
    .then(connection => {
        console.log("MySQL Database Connected Successfully!");
        connection.release();
    })
    .catch(error => {
        console.log("Database Connection Failed:", error.message);
    });
