
const express = require("express");
const router = express.Router();

const db = require("../db");

// GET - Get all students
router.get("/", async (req, res) => {
    try {
        const [students] = await db.query("SELECT * FROM students");
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: "Error fetching students" });
    }
});

// POST - Add a new student
router.post("/", async (req, res) => {
    try {
        const { student_id, name, email, department } = req.body;

        const [result] = await db.query(
            "INSERT INTO students (student_id, name, email, department) VALUES (?, ?, ?, ?)",
            [student_id, name, email, department]
        );

        res.status(201).json({
            message: "Student added successfully",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: "Error adding student" });
    }
});

// PUT - Update a student
router.put("/:id", async (req, res) => {
    try {
        const { student_id, name, email, department } = req.body;
        const { id } = req.params;

        const [result] = await db.query(
            "UPDATE students SET student_id = ?, name = ?, email = ?, department = ? WHERE id = ?",
            [student_id, name, email, department, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error updating student" });
    }
});

// DELETE - Delete a student
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM students WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully" });

    }
    catch (error) {
    console.error("Delete Student Error:", error);

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(400).json({
            message: "Cannot delete this student because they have issue history."
        });
    }

    res.status(500).json({
        message: "Error deleting student"
    });
    }
});

module.exports = router;
