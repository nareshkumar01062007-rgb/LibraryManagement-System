const express = require("express");
const router = express.Router();

const db = require("../db");

// GET - Get all books
router.get("/", async (req, res) => {
    try {
        const [books] = await db.query("SELECT * FROM books");
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books" });
    }
});

// POST - Add a new book
router.post("/", async (req, res) => {
    try {
        const { book_id, title, author, category } = req.body;

        const [result] = await db.query(
            "INSERT INTO books (book_id, title, author, category) VALUES (?, ?, ?, ?)",
            [book_id, title, author, category]
        );

        res.status(201).json({
            message: "Book added successfully",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: "Error adding book" });
    }
});
// PUT - Update a book
router.put("/:id", async (req, res) => {
    try {
        const { book_id, title, author, category } = req.body;
        const { id } = req.params;

        const [result] = await db.query(
            "UPDATE books SET book_id = ?, title = ?, author = ?, category = ? WHERE id = ?",
            [book_id, title, author, category, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book updated successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error updating book" });
    }
});

// DELETE - Delete a book
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM books WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book deleted successfully" });

    } 
    catch (error) {
    console.error("Delete Book Error:", error);

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(400).json({
            message: "Cannot delete this book because it has issue history."
        });
    }

    res.status(500).json({
        message: "Error deleting book"
    });
}
});

module.exports = router;