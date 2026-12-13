# Employee Management System (EMS Pro)

A Full Stack Employee Management System built using Node.js, Express.js, MySQL, HTML, CSS, and JavaScript.

## Features
- Add new employees
- View all employees
- Update employee details
- Delete employees
- Search employees
- MySQL database integration
- REST API architecture

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MySQL
- Git & GitHub

## Project Structure
```text
ems-pro/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/sanusingh123/employee-management-system.git
```

2. Open backend:
```bash
cd employee-management-system/backend
npm install
```

3. Configure your `.env` file:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ems_db
```

4. Create the MySQL database and employees table.

5. Start backend:
```bash
npm run dev
```

6. Open `frontend/index.html` using Live Server.

## Author
Sanu Kumar

GitHub: https://github.com/sanusingh123

Portfolio: https://sanusingh123.github.io/portfolio/