const API_URL = "https://panuval-backend.onrender.com/api";
let editingBookRow = null;

async function addBook() {

    let title = document.getElementById("bookTitle").value.trim();
    let author = document.getElementById("authorName").value.trim();
    let id = document.getElementById("bookId").value.trim();
    let category = document.getElementById("category").value;

    if (!title || !author || !id || !category) {
        alert("Please fill all fields!");
        return;
    }

    try {
        let url = editingBookRow
            ? `${API_URL}/books/${editingBookRow.dataset.id}`
            : `${API_URL}/books`;

        let method = editingBookRow ? "PUT" : "POST";

        let response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                book_id: id,
                title: title,
                author: author,
                category: category
            })
        });

        let result = await response.json();

        if (!response.ok) {
            alert(result.message || "Unable to save book");
            return;
        }

        alert(result.message);

        editingBookRow = null;

        document.getElementById("bookSubmitButton").textContent = "Add Book";
        document.getElementById("bookForm").reset();

        await loadBooks();

    } catch (error) {
        console.error(error);
        alert("Backend connection failed!");
    }
}
async function loadBooks() {

    try {
        let response = await fetch(`${API_URL}/books`);
        let books = await response.json();

        let table = document.getElementById("bookTable");
        table.innerHTML = "";

        books.forEach(book => {

            let row = table.insertRow();

            row.dataset.id = book.id;

            row.innerHTML = `
                <td>${book.book_id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.category}</td>
                <td>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;
        });

        attachBookActions();
        updateDashboard();

    } catch (error) {
        console.error("Error loading books:", error);
        alert("Unable to load books!");
    }
}
function searchBooks() {
    filterBooks();
}

function filterBooks() {
    let searchValue = document.getElementById("searchBook").value.toLowerCase();
    let selectedCategory = document.getElementById("categoryFilter").value;

    let books = document.querySelectorAll("#bookTable tr");

    for (let book of books) {
        let bookTitle = book.cells[1].textContent.toLowerCase();
        let bookCategory = book.cells[3].textContent;

        if (
            bookTitle.includes(searchValue) &&
            (selectedCategory === "" || bookCategory === selectedCategory)
        ) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }
    }
}
function searchIssuedBooks() {

    let searchValue = document.getElementById("searchIssued").value.toLowerCase();

    let issuedBooks = document.querySelectorAll("#issuedBookTable tr");

    for (let row of issuedBooks) {

        let studentId = row.cells[0].textContent.toLowerCase();
        let bookId = row.cells[1].textContent.toLowerCase();

        if (
            studentId.includes(searchValue) ||
            bookId.includes(searchValue)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
}
function checkOverdueBooks() {

    let today = new Date().toISOString().split("T")[0];

    let issuedBooks = document.querySelectorAll("#issuedBookTable tr");

    for (let row of issuedBooks) {

        let returnDate = row.cells[3].textContent;
        let status = row.cells[4];

        if (
            returnDate < today &&
            (status.textContent === "Issued" || status.textContent === "Overdue")
        ) {
            
            status.textContent = "Overdue";
            status.classList.add("overdue-status");
        }
    }
}
let editingStudentRow = null;

async function addStudent() {

    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentId").value.trim();
    let email = document.getElementById("studentEmail").value.trim();
    let department = document.getElementById("studentDepartment").value.trim();

    if (!name || !id || !email || !department) {
        alert("Please fill all student details!");
        return;
    }

    try {

        let url = editingStudentRow
            ? `${API_URL}/students/${editingStudentRow.dataset.id}`
            : `${API_URL}/students`;

        let method = editingStudentRow ? "PUT" : "POST";

        let response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                student_id: id,
                name: name,
                email: email,
                department: department
            })
        });

        let result = await response.json();

        if (!response.ok) {
            alert(result.message || "Unable to save student");
            return;
        }

        alert(result.message);

        editingStudentRow = null;

        document.getElementById("studentSubmitButton").textContent = "Add Student";

        document.getElementById("studentForm").reset();

        await loadStudents();

    } catch (error) {

        console.error(error);
        alert("Backend connection failed!");

    }
}
async function loadStudents() {

    try {

        let response = await fetch(`${API_URL}/students`);
        let students = await response.json();

        let table = document.getElementById("studentTable");
        table.innerHTML = "";

        students.forEach(student => {

            let row = table.insertRow();

            row.dataset.id = student.id;

            row.innerHTML = `
                <td>${student.student_id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.department}</td>
                <td>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;

        });

        attachStudentActions();
        updateDashboard();

    } catch (error) {

        console.error("Error loading students:", error);
        alert("Unable to load students!");

    }
}

function cancelStudentEdit() {

    editingStudentRow = null;

    document.getElementById("studentForm").reset();

    document.getElementById("studentSubmitButton").textContent = "Add Student";

    alert("Edit cancelled!");

}

function searchStudents() {

    let searchValue = document.getElementById("searchStudent").value.toLowerCase();

    let students = document.querySelectorAll("#studentTable tr");

    for (let student of students) {

        let studentName = student.cells[1].textContent.toLowerCase();

        if (studentName.includes(searchValue)) {
            student.style.display = "";
        }
        else {
            student.style.display = "none";
        }

    }
}

async function updateDashboard() {

    try {

        let response = await fetch(`${API_URL}/dashboard`);
        let data = await response.json();

        if (!response.ok) {
            throw new Error("Dashboard loading failed");
        }

        document.getElementById("totalBooks").textContent = data.totalBooks;

        document.getElementById("totalStudents").textContent = data.totalStudents;

        document.getElementById("issuedBooks").textContent = data.issuedBooks;

        document.getElementById("availableBooks").textContent = data.availableBooks;

        document.getElementById("overdueBooks").textContent = data.overdueBooks;
        await loadDashboardAnalytics();

    }
     catch (error) {
        

        console.error("Dashboard Error:", error);

    }
}
function attachBookActions() {

    let rows = document.querySelectorAll("#bookTable tr");

    rows.forEach(row => {

        let editButton = row.querySelector(".edit-btn");
        let deleteButton = row.querySelector(".delete-btn");

        // Edit Book
        editButton.addEventListener("click", function () {

            editingBookRow = row;

            document.getElementById("bookId").value = row.cells[0].textContent;
            document.getElementById("bookTitle").value = row.cells[1].textContent;
            document.getElementById("authorName").value = row.cells[2].textContent;
            document.getElementById("category").value = row.cells[3].textContent;

            document.getElementById("bookSubmitButton").textContent = "Update Book";
        });

        // Delete Book
        deleteButton.addEventListener("click", async function () {

            if (!confirm("Are you sure you want to delete this book?")) {
                return;
            }

            try {

                let response = await fetch(
                    `${API_URL}/books/${row.dataset.id}`,
                    {
                        method: "DELETE"
                    }
                );

                let result = await response.json();

                if (!response.ok) {
                    alert(result.message || "Unable to delete book");
                    return;
                }

                alert(result.message);

                await loadBooks();

            } catch (error) {

                console.error(error);
                alert("Backend connection failed!");

            }
        });

    });
}
function attachStudentActions() {

    let rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {

        let editButton = row.querySelector(".edit-btn");
        let deleteButton = row.querySelector(".delete-btn");

        // Edit Student
        editButton.addEventListener("click", function () {

            editingStudentRow = row;

            document.getElementById("studentName").value = row.cells[1].textContent;
            document.getElementById("studentId").value = row.cells[0].textContent;
            document.getElementById("studentEmail").value = row.cells[2].textContent;
            document.getElementById("studentDepartment").value = row.cells[3].textContent;

            document.getElementById("studentSubmitButton").textContent = "Update Student";

            document.getElementById("studentName").focus();

        });

        // Delete Student
        deleteButton.addEventListener("click", async function () {

            if (!confirm("Are you sure you want to delete this student?")) {
                return;
            }

            try {

                let response = await fetch(
                    `${API_URL}/students/${row.dataset.id}`,
                    {
                        method: "DELETE"
                    }
                );

                let result = await response.json();

                if (!response.ok) {
                    alert(result.message || "Unable to delete student");
                    return;
                }

                alert(result.message);

                await loadStudents();

            } catch (error) {

                console.error(error);
                alert("Backend connection failed!");

            }

        });

    });
}
async function issueBook() {

    let studentId = document.getElementById("issueStudentId").value.trim();
    let bookId = document.getElementById("issueBookId").value.trim();
    let issueDate = document.getElementById("issueDate").value;
    let returnDate = document.getElementById("returnDate").value;

    if (!studentId || !bookId || !issueDate || !returnDate) {
        alert("Please fill all fields!");
        return;
    }

    let today = new Date().toISOString().split("T")[0];

    if (issueDate < today) {
        alert("Issue date cannot be in the past!");
        return;
    }

    if (returnDate < issueDate) {
        alert("Return date cannot be before issue date!");
        return;
    }

    try {

        let response = await fetch(`${API_URL}/issues`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                student_id: studentId,
                book_id: bookId,
                issue_date: issueDate,
                return_date: returnDate
            })
        });

        let result = await response.json();

        if (!response.ok) {
            alert(result.message || "Unable to issue book");
            return;
        }

        alert(result.message);

        document.getElementById("issueForm").reset();

        await loadIssues();
        await loadBooks();
        await loadStudents();

    } catch (error) {

        console.error(error);
        alert("Backend connection failed!");

    }
}
async function loadIssues() {

    try {

        let response = await fetch(`${API_URL}/issues`);
        let issues = await response.json();

        let table = document.getElementById("issuedBookTable");
        table.innerHTML = "";

        issues.forEach(issue => {

            let row = table.insertRow();

            row.dataset.id = issue.id;

            let issueDate = issue.issue_date.split("T")[0];
            let returnDate = issue.return_date.split("T")[0];

            row.innerHTML = `
                <td>${issue.student_id}</td>
                <td>${issue.book_id}</td>
                <td>${issueDate}</td>
                <td>${returnDate}</td>
                <td>${issue.status}</td>
                <td>
                    <button class="return-btn">Return</button>
                </td>
            `;

        });

        attachIssuedActions();
        checkOverdueBooks();
        updateDashboard();

    } catch (error) {

        console.error("Error loading issues:", error);
        alert("Unable to load issue records!");

    }
}
function attachIssuedActions() {

    let rows = document.querySelectorAll("#issuedBookTable tr");

    rows.forEach(row => {

        let returnButton = row.querySelector(".return-btn");

        returnButton.addEventListener("click", async function () {

            let status = row.cells[4].textContent;

            if (status === "Returned") {
                alert("This book is already returned!");
                return;
            }

            try {

                let response = await fetch(
                    `${API_URL}/issues/return/${row.dataset.id}`,
                    {
                        method: "PUT"
                    }
                );

                let result = await response.json();

                if (!response.ok) {
                    alert(result.message || "Unable to return book");
                    return;
                }

                alert(result.message);

                await loadIssues();
                await loadBooks();

            } catch (error) {

                console.error(error);
                alert("Backend connection failed!");

            }

        });

    });
}

async function loadDashboardAnalytics() {

    try {

        const [booksResponse, issuesResponse] = await Promise.all([
            fetch(`${API_URL}/books`),
            fetch(`${API_URL}/issues`)
        ]);

        if (!booksResponse.ok || !issuesResponse.ok) {
            throw new Error("Unable to load analytics");
        }

        const books = await booksResponse.json();
        const issues = await issuesResponse.json();

        // BOOK CATEGORY ANALYTICS

        const categories = {};

        books.forEach(book => {
            categories[book.category] =
                (categories[book.category] || 0) + 1;
        });

        const categoryContainer =
            document.getElementById("categoryAnalytics");

        categoryContainer.innerHTML = "";

        if (Object.keys(categories).length === 0) {

            categoryContainer.innerHTML =
                "<p>No books available yet.</p>";

        } else {

            Object.entries(categories).forEach(([category, count]) => {

                const percentage = (count / books.length) * 100;

                categoryContainer.innerHTML += `
                    <div class="category-item">

                        <div class="category-info">
                            <span>${category}</span>
                            <strong>${count}</strong>
                        </div>

                        <div class="category-track">
                            <div class="category-fill"
                                style="width: ${percentage}%">
                            </div>
                        </div>

                    </div>
                `;

            });

        }

        // RECENT ACTIVITIES

        const activityContainer =
            document.getElementById("recentActivities");

        activityContainer.innerHTML = "";

        if (issues.length === 0) {

            activityContainer.innerHTML =
                "<p>No recent activities found.</p>";

        } else {

            issues.slice(0, 5).forEach(issue => {

                const activityClass =
                    issue.status === "Returned"
                        ? "activity-returned"
                        : issue.status === "Overdue"
                        ? "activity-overdue"
                        : "activity-issued";

                activityContainer.innerHTML += `
                    <div class="activity-item">

                        <div class="activity-icon ${activityClass}">
                            ${issue.status === "Returned" ? "✓" : "📖"}
                        </div>

                        <div class="activity-details">
                            <strong>Book ${issue.book_id}</strong>
                            <span>Student ID: ${issue.student_id}</span>
                        </div>

                        <span class="activity-status ${activityClass}">
                            ${issue.status}
                        </span>

                    </div>
                `;

            });

        }

    } catch (error) {

        console.error("Analytics Error:", error);

    }

}

/* SIDEBAR ACTIVE NAVIGATION */

const navLinks = document.querySelectorAll(".sidebar a");

const pageSections = document.querySelectorAll(
    "#dashboard, #books, #students, #borrowed"
);

// Sidebar click active effect
navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// Scroll active effect

window.addEventListener("scroll", function () {

    let currentSection = "";

    pageSections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 200) {
            currentSection = section.id;
        }

    });

    if (currentSection) {

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

});

/* MOBILE SIDEBAR TOGGLE */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", function () {
    sidebar.classList.toggle("open");

    if (sidebar.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

// Close sidebar after clicking a menu link

document.querySelectorAll(".sidebar nav a").forEach(link => {
    link.addEventListener("click", function () {
        sidebar.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});




window.onload = async function () {

    await loadBooks();

    await loadStudents();

    await loadIssues();

};
