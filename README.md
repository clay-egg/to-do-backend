# Todo Backend API

A RESTful API for managing todo items, built with Node.js, Express, TypeScript, and MySQL.

## 🌟 Frontend Application

This is the backend service for the Todo application. The frontend repository is available at:
[Todo Frontend Repository](https://github.com/clay-egg/to-do-app)

## 🚀 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MySQL
- **Package Manager**: npm
- **API Testing**: [![Run in Postman](https://run.pstmn.io/button.svg)](https://app.getpostman.com/run-collection/7dbaae771b8b4eb3b3ce)

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v8.0 or higher)
- npm (comes with Node.js)
- [Postman](https://www.postman.com/downloads/) (for API testing)

## 🛠️ Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd to-do-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add the following variables:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=todo_db
   DB_PORT=3306
   ```

4. Set up the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS todo_db;
   USE todo_db;
   
   CREATE TABLE IF NOT EXISTS todos (
     id INT AUTO_INCREMENT PRIMARY KEY,
     title VARCHAR(255) NOT NULL,
     completed BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

## 🚦 Running the Server

### Development
To run the server in development mode with auto-reload:
```bash
npm run dev
```

The server will be available at `http://localhost:3000`

### Production
To build and run in production:
```bash
npm run build
npm start
```

## 🧪 API Documentation

### Postman Collection

You can import the Postman collection to test the API endpoints:

1. **Import Collection**:
   - Click the "Run in Postman" button above, or
   - Import `Todo API.postman_collection.json` into Postman

2. **Environment Setup**:
   - Create a new environment in Postman
   - Add a variable `base_url` with value `http://localhost:3000`

### Available Endpoints

#### Todos

- **GET** `/todos` - Get all todos
  ```bash
  curl -X GET http://localhost:3000/todos
  ```

- **POST** `/todos` - Create a new todo
  ```bash
  curl -X POST http://localhost:3000/todos \
    -H "Content-Type: application/json" \
    -d '{"title": "New todo item"}'
  ```

- **PUT** `/todos/:id` - Update a todo
  ```bash
  curl -X PUT http://localhost:3000/todos/1 \
    -H "Content-Type: application/json" \
    -d '{"title": "Updated todo", "completed": true}'
  ```

- **DELETE** `/todos/:id` - Delete a todo
  ```bash
  curl -X DELETE http://localhost:3000/todos/1
  ```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.
