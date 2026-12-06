
const express = require("express");
const router = express.Router();

const db = require("../db");

// GET - Dashboard statistics
router.get("/", async (req, res) => {
    try {
        // Total Books
        const [books] = await db.query(
            "SELECT COUNT(*) AS totalBooks FROM books"
        );

        // Total Students
        const [students] = await db.query(
            "SELECT COUNT(*) AS totalStudents FROM students"
        );

        // Issued Books
        const [issued] = await db.query(
            "SELECT COUNT(*) AS issuedBooks FROM book_issues WHERE status = 'Issued'"
        );
        // Update overdue status
await db.query(`
    UPDATE book_issues
    SET status = 'Overdue'
    WHERE return_date < CURDATE()
    AND status = 'Issued'
`);

        // Overdue Books
        const [overdue] = await db.query(
            "SELECT COUNT(*) AS overdueBooks FROM book_issues WHERE status = 'Overdue'"
        );

        // Available Books
        const [available] = await db.query(`
            SELECT COUNT(*) AS availableBooks
            FROM books
            WHERE book_id NOT IN (
                SELECT book_id
                FROM book_issues
                WHERE status IN ('Issued', 'Overdue')
            )
        `);

        res.json({
            totalBooks: books[0].totalBooks,
            totalStudents: students[0].totalStudents,
            issuedBooks: issued[0].issuedBooks,
            availableBooks: available[0].availableBooks,
            overdueBooks: overdue[0].overdueBooks
        });

    } catch (error) {
        console.error("Dashboard Error:", error);

        res.status(500).json({
            message: "Error fetching dashboard statistics"
        });
    }
});

module.exports = router;
