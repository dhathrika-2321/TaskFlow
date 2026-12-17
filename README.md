
# TaskFlow – MERN Task Management Application

## 1. Project Description

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize, track, update and manage their daily tasks through a simple dashboard.

## 2. Features

- Dashboard with task statistics.
- Create new tasks.
- View all tasks.
- Edit task details.
- Delete tasks.
- Set task priorities: Low, Medium and High.
- Manage task statuses: To Do, In Progress and Completed.
- Store task information in MongoDB.
- Responsive and user-friendly interface.

## 3. Technologies Used

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – Runtime environment
- Vite – Frontend development tool
- CSS – Styling

## 4. Project Architecture

```text
TaskFlow/
├── backend/
│   ├── server.js
│   ├── Task.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file and configure your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm start
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 6. Testing

The following application workflows were tested:

- Creating a task.
- Editing task details.
- Updating task status.
- Refreshing the page to verify MongoDB persistence.
- Checking dashboard statistics.
- Verifying completed tasks.

## 7. Screenshots

Screenshots of the TaskFlow dashboard and task management functionality are included with the project submission.

## 8. AI Development Experience – Code0

The Code0 VS Code extension was used during development to assist with React component development.

### Development Activities

1. Sidebar Component: Assisted with developing the sidebar navigation and profile section.
2. Dashboard Header: Assisted with the dashboard greeting and Add Task interface.
3. Recent Tasks Component: Assisted with the task listing interface.
4. StatCard Component: Assisted with displaying task statistics.

The generated suggestions were reviewed and tested in the application. Component behaviour and UI changes were independently verified.

## 9. Future Improvements

- User authentication.
- Task search and filtering.
- Improved responsive design.
- Deployment for public access.

## 10. Author

Moluguram Dhathrika

MERN Stack Project – Software Developer Intern Assessment

## 11. GitHub Repository

https://github.com/dhathrika-2321/TaskFlow
