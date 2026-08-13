# Task Manager API (Practical 5)

A modular, clean, and beginner-friendly RESTful API built using Node.js, Express, and MongoDB (via Mongoose). This API handles task management with schema validation, custom request logging, JSON content-type verification, and standard HTTP response status codes.

---

## Folder Structure

```text
task-manager-api/
│── models/
│     └── Task.js
│── routes/
│     └── taskRoutes.js
│── controllers/
│     └── taskController.js
│── middleware/
│     ├── logger.js
│     ├── errorHandler.js
│     └── validateJson.js
│── .env
│── .env.example
│── .gitignore
│── package.json
│── server.js
│── README.md
```

---

## Tech Stack & Dependencies

- **Node.js** & **Express** - Backend server & routing framework
- **MongoDB** & **Mongoose** - Database & Object Data Modeling (ODM) library
- **dotenv** - Environment configuration loader

---

## Installation & Setup

1. **Prerequisites:** Ensure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/try/download/community) installed locally.
2. **Navigate to the Project Directory:**
   ```bash
   cd task-manager-api
   ```
3. **Install Dependencies:**
   ```bash
   npm install
   ```

---

## MongoDB Setup

This application connects to a MongoDB database. You can use either a local MongoDB instance or a cloud-based MongoDB Atlas cluster.

### 1. Local MongoDB (Recommended for development)
- Ensure your MongoDB Service is running.
- Use the default local connection string: `mongodb://127.0.0.1:27017/task_manager`

### 2. MongoDB Atlas (Cloud)
- Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
- Obtain your connection URI string, substituting `<db_password>` and `<username>`.

---

## Environment Variable Setup

The database connection URI must never be hardcoded into JavaScript files. Follow these steps to configure environment variables:

1. Create a `.env` file in the root folder of the project.
2. Add your `MONGO_URI` configuration inside `.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/task_manager
   ```
3. A template file named `.env.example` is provided for reference:
   ```env
   MONGO_URI=your_mongodb_connection_string
   ```
4. **Note:** `.env` is automatically ignored by Git (configured in `.gitignore`) to protect connection credentials.

---

## Running the Server

- **Development Mode** (Auto-restart on save using Node `--watch`):
  ```bash
  npm run dev
  ```
- **Production / Standard Mode**:
  ```bash
  npm start
  ```

### Port Handling & Failover
By default, the server runs on port `5000`. If port `5000` is already in use by another application, the server will catch the conflict and automatically increment to fallback ports (e.g. `5001`, `5002`) instead of crashing.

---

## Mongoose Task Schema

The Mongoose Model is defined in `models/Task.js`. Below is the schema structure:

| Field | Type | Required? | Defaults / Constraints | Description |
|---|---|---|---|---|
| `title` | `String` | **Yes** | Required, custom non-empty validator, trimmed on save | The title or name of the task. |
| `description`| `String` | No | Default: `""` (empty string) | Detailed description of the task. |
| `completed` | `Boolean`| No | Default: `false` | Status indicating if the task is finished. |
| `priority` | `String` | No | Enum: `["low", "medium", "high"]`, Default: `"medium"` | Priority level of the task. |
| `createdAt` | `Date` | No | Default: `Date.now` | UTC Timestamp when the task was created. |

### Schema Features:
1. **Title Validation:** Rejects empty or whitespace-only inputs.
2. **Pre-Save Hook:** Automatically runs a middleware hook before saving the document to trim whitespace from the `title`.
3. **Structured Validation Errors:** If a validation fails, the global error handler intercepts the error and returns a clean, user-friendly JSON structure instead of leaking the raw Mongoose error stack.

---

## API Endpoints

All routes are mounted relative to `/tasks`.

| Method | Endpoint | Description | Success Code | Error Code | Request Body / Parameters |
|---|---|---|---|---|---|
| **GET** | `/tasks` | Retrieve all tasks from database. | `200 OK` | `500 Internal Error` | None |
| **GET** | `/tasks/:id` | Retrieve a single task by its ObjectId. | `200 OK` | `404 Not Found` | URL Parameter: `:id` (24-char hex string) |
| **POST** | `/tasks` | Create a new task. | `201 Created` | `400 Bad Request` | JSON body with task details |
| **PUT** | `/tasks/:id` | Update an existing task by its ObjectId. | `200 OK` | `404 Not Found`, `400 Bad Request` | URL Parameter: `:id`, JSON body updates |
| **DELETE**| `/tasks/:id` | Delete a task from the database. | `200 OK` | `404 Not Found` | URL Parameter: `:id` |

---

## Example Postman Requests

### 1. GET /tasks (Get All Tasks)
- **Method:** `GET`
- **URL:** `http://localhost:5000/tasks`
- **Response Format (200 OK):**
  ```json
  [
    {
      "_id": "64c39dc98f828a2a4bdf6721",
      "title": "Learn Mongoose Schema Design",
      "description": "Create schemas, hooks, validation rules, and error formatters.",
      "completed": false,
      "priority": "high",
      "createdAt": "2026-08-13T12:00:00.000Z",
      "__v": 0
    }
  ]
  ```

### 2. POST /tasks (Create Task)
- **Method:** `POST`
- **URL:** `http://localhost:5000/tasks`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "title": " Complete Practical 5  ",
    "description": "Connect Express to MongoDB using Mongoose and implement validation.",
    "priority": "high"
  }
  ```
- **Response Format (201 Created):**
  *(Note that title is automatically trimmed on save)*
  ```json
  {
    "_id": "64c39dc98f828a2a4bdf6721",
    "title": "Complete Practical 5",
    "description": "Connect Express to MongoDB using Mongoose and implement validation.",
    "completed": false,
    "priority": "high",
    "createdAt": "2026-08-13T12:01:30.000Z",
    "__v": 0
  }
  ```

### 3. GET /tasks/:id (Get Single Task)
- **Method:** `GET`
- **URL:** `http://localhost:5000/tasks/64c39dc98f828a2a4bdf6721`
- **Response Format (200 OK):**
  ```json
  {
    "_id": "64c39dc98f828a2a4bdf6721",
    "title": "Complete Practical 5",
    "description": "Connect Express to MongoDB using Mongoose and implement validation.",
    "completed": false,
    "priority": "high",
    "createdAt": "2026-08-13T12:01:30.000Z",
    "__v": 0
  }
  ```

### 4. PUT /tasks/:id (Update Task)
- **Method:** `PUT`
- **URL:** `http://localhost:5000/tasks/64c39dc98f828a2a4bdf6721`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "completed": true,
    "priority": "medium"
  }
  ```
- **Response Format (200 OK):**
  ```json
  {
    "_id": "64c39dc98f828a2a4bdf6721",
    "title": "Complete Practical 5",
    "description": "Connect Express to MongoDB using Mongoose and implement validation.",
    "completed": true,
    "priority": "medium",
    "createdAt": "2026-08-13T12:01:30.000Z",
    "__v": 0
  }
  ```

### 5. DELETE /tasks/:id (Delete Task)
- **Method:** `DELETE`
- **URL:** `http://localhost:5000/tasks/64c39dc98f828a2a4bdf6721`
- **Response Format (200 OK):**
  ```json
  {
    "message": "Task deleted successfully"
  }
  ```

---

## Validation Failure Handling

If required fields are missing, or invalid data types are sent (such as an incorrect `priority` enum), the server returns a structured response.

### Missing Title Request:
- **POST /tasks**
- **Body:** `{"description": "No title provided"}`
- **Response Format (400 Bad Request):**
  ```json
  {
    "error": "Validation failed",
    "details": {
      "title": "Title is required"
    }
  }
  ```

### Invalid Priority Request:
- **POST /tasks**
- **Body:** `{"title": "Valid Title", "priority": "critical"}`
- **Response Format (400 Bad Request):**
  ```json
  {
    "error": "Validation failed",
    "details": {
      "priority": "Priority must be 'low', 'medium', or 'high'"
    }
  }
  ```
