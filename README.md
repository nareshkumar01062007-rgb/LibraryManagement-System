# 📚 Panuval – Library Management System

Panuval is a web-based Library Management System designed to simplify library operations such as managing books, maintaining student records, issuing books, and tracking returns.

## 🚀 Live Demo

- **Frontend:** https://panuval.vercel.app/
- **Backend:** https://panuval-backend.onrender.com/

## ✨ Features

### 📖 Book Management
- Add new books
- Edit book details
- Delete books
- Search books
- Filter books by category

### 👨‍🎓 Student Management
- Add student records
- Edit student details
- Delete student records
- Search students

### 🔄 Book Issue & Return
- Issue books to students
- Track issue and return dates
- Return issued books
- Automatically identify overdue books
- Prevent duplicate active book issues

### 📊 Dashboard
- Total books
- Total students
- Issued books
- Available books
- Overdue books
- Category analytics
- Recent activities

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Structure |
| CSS | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MySQL | Database |
| TiDB Cloud | Cloud database hosting |
| Render | Backend deployment |
| Vercel | Frontend deployment |

## 📁 Project Structure

```text
Panuval/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── backend/
    ├── server.js
    ├── db.js
    ├── package.json
    ├── .env
    │
    └── routes/
        ├── books.js
        ├── students.js
        ├── issues.js
        └── dashboard.js
```

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/nareshkumar01062007-rgb/LibraryManagement-System.git
```

### 2. Open the project

```bash
cd LibraryManagement-System
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
DB_HOST=your_database_host
DB_PORT=4000
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=library_management
```

Use your own database credentials. Never commit your `.env` file.

### 5. Start the backend

```bash
npm start
```

The backend will run on:

```text
http://localhost:5000
```

### 6. Run the frontend

Open `index.html` in your browser using VS Code Live Server.

Make sure the API URL in `script.js` points to your local backend when running locally:

```javascript
const API_URL = "http://localhost:5000/api";
```

## 🗄️ Database

The application uses three main tables:

- `books` – Stores book information.
- `students` – Stores student information.
- `book_issues` – Tracks book issues, returns and overdue status.

## 📌 Future Improvements

- User authentication and role-based access
- Fine calculation for overdue books
- Book reservation functionality
- Detailed reports and export options

## 👨‍💻 Developer

**Naresh Kumar R J**

- GitHub: [nareshkumar01062007-rgb](https://github.com/nareshkumar01062007-rgb)
- LinkedIn: [Naresh Kumar R J](https://linkedin.com/in/naresh-kumar-r-j-a6a89a38a)

---

Built with ❤️ as a learning project to gain practical experience in web development, backend APIs, database management and deployment.
