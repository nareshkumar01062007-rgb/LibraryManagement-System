
const express = require("express");
const router = express.Router();

const db = require("../db");

// GET - Get all book issues
router.get("/", async (req, res) => {
    try {
        await db.query(`
    UPDATE book_issues
    SET status = 'Overdue'
    WHERE return_date < CURDATE()
    AND status = 'Issued'
`);
        const [issues] = await db.query(`
            SELECT * FROM book_issues
            ORDER BY id DESC
        `);

        res.json(issues);

    } catch (error) {
        res.status(500).json({ message: "Error fetching book issues" });
    }
});

// POST - Issue a book
router.post("/", async (req, res) => {
    try {
        const { student_id, book_id, issue_date, return_date } = req.body;

        // Check student exists
        const [students] = await db.query(
            "SELECT * FROM students WHERE student_id = ?",
            [student_id]
        );

        if (students.length === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        // Check book exists
        const [books] = await db.query(
            "SELECT * FROM books WHERE book_id = ?",
            [book_id]
        );

        if (books.length === 0) {
            return res.status(404).json({ message: "Book not found" });
        }

        // Check whether book is already issued
        const [activeIssues] = await db.query(
            "SELECT * FROM book_issues WHERE book_id = ? AND status IN ('Issued', 'Overdue')",
            [book_id]
        );

        if (activeIssues.length > 0) {
            return res.status(400).json({ message: "Book is already issued" });
        }

        // Add issue record
        const [result] = await db.query(
            "INSERT INTO book_issues (student_id, book_id, issue_date, return_date, status) VALUES (?, ?, ?, ?, 'Issued')",
            [student_id, book_id, issue_date, return_date]
        );

        res.status(201).json({
            message: "Book issued successfully",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: "Error issuing book" });
    }
});

// PUT - Return a book
router.put("/return/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            "UPDATE book_issues SET status = 'Returned' WHERE id = ? AND status IN ('Issued', 'Overdue')",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Active issue not found" });
        }

        res.json({ message: "Book returned successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error returning book" });
    }
});

module.exports = router;
