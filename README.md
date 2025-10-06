# Employee Management System

A full-stack employee management application with Next.js frontend and Express.js backend.

## Features

- Employee CRUD operations
- SQLite database
- RESTful API
- Modern UI with Tailwind CSS
- Search and filter functionality
- Responsive design

## Project Structure

```
employee-management/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   └── employees.js
│   ├── tests/
│   │   └── employees.test.js
│   ├── server.js
│   └── package.json
├── client/
│   ├── app/
│   │   ├── components/
│   │   │   ├── EmployeeForm.tsx
│   │   │   ├── EmployeeList.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── SearchBar.tsx
│   │   ├── services/
│   │   │   └── employeeService.ts
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── reports/
│   │   │   └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── public/
│   ├── next.config.ts
│   └── package.json
└── README.md
```

## Setup

### Prerequisites
- Node.js (v14+)
- npm

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## API Endpoints

- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, SQLite
- **Testing**: Jest
