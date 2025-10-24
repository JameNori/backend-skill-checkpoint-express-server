# Q&A Platform API

A RESTful API for a Question and Answer platform built with Express.js and PostgreSQL.

## 🚀 Features

- **Questions Management**: Create, read, update, delete, and search questions
- **Answers Management**: Add, view, and delete answers for specific questions
- **Search Functionality**: Search questions by title and category
- **Data Validation**: Input validation for all endpoints
- **Error Handling**: Comprehensive error handling with meaningful messages

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd backend-skill-checkpoint-express-server
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up PostgreSQL database**

   ```sql
   CREATE DATABASE qa_platform;

   -- Create questions table
   CREATE TABLE questions (
       id SERIAL PRIMARY KEY,
       title VARCHAR(255) NOT NULL,
       description TEXT NOT NULL,
       category VARCHAR(100) NOT NULL
   );

   -- Create answers table
   CREATE TABLE answers (
       id SERIAL PRIMARY KEY,
       question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE,
       content TEXT NOT NULL
   );
   ```

4. **Update database connection**
   Edit `utils/db.mjs` and update the connection string:

   ```javascript
   const connectionPool = new Pool({
     connectionString:
       "postgresql://username:password@localhost:5432/qa_platform",
   });
   ```

5. **Start the server**
   ```bash
   npm start
   ```

The server will run on `http://localhost:4000`

## 📚 API Endpoints

### Questions

| Method   | Endpoint                 | Description                               |
| -------- | ------------------------ | ----------------------------------------- |
| `GET`    | `/questions/`            | Get all questions                         |
| `GET`    | `/questions/search`      | Search questions by title and/or category |
| `GET`    | `/questions/:questionId` | Get a specific question                   |
| `POST`   | `/questions/`            | Create a new question                     |
| `PUT`    | `/questions/:questionId` | Update a question                         |
| `DELETE` | `/questions/:questionId` | Delete a question                         |

### Answers

| Method   | Endpoint                         | Description                    |
| -------- | -------------------------------- | ------------------------------ |
| `GET`    | `/questions/:questionId/answers` | Get all answers for a question |
| `POST`   | `/questions/:questionId/answers` | Add an answer to a question    |
| `DELETE` | `/questions/:questionId/answers` | Delete an answer               |

### General

| Method | Endpoint | Description            |
| ------ | -------- | ---------------------- |
| `GET`  | `/test`  | Test server connection |

## 📝 API Documentation

### Create Question

```http
POST /questions/
Content-Type: application/json

{
  "title": "How to use Express.js?",
  "description": "I'm new to Express.js and want to learn the basics",
  "category": "Technology"
}
```

**Response:**

```json
{
  "message": "Question created successfully."
}
```

### Search Questions

```http
GET /questions/search?title=express&category=technology
```

**Response:**

```json
{
  "data": [
    {
      "id": 1,
      "title": "How to use Express.js?",
      "description": "I'm new to Express.js...",
      "category": "Technology"
    }
  ]
}
```

### Add Answer

```http
POST /questions/1/answers
Content-Type: application/json

{
  "content": "Express.js is a web framework for Node.js..."
}
```

**Response:**

```json
{
  "message": "Answer created successfully."
}
```

## 🔧 Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (Invalid data)
- `404` - Not Found
- `500` - Internal Server Error

**Error Response Format:**

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

## 🧪 Testing

Test the API using tools like Postman or curl:

```bash
# Test server
curl http://localhost:4000/test

# Create a question
curl -X POST http://localhost:4000/questions/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Question","description":"Test Description","category":"Test"}'

# Search questions
curl "http://localhost:4000/questions/search?title=test"
```

## 📁 Project Structure

```
backend-skill-checkpoint-express-server/
├── app.mjs                    # Main application file
├── package.json              # Dependencies and scripts
├── routes/
│   ├── questions.mjs         # Question routes
│   └── answers.mjs           # Answer routes
├── middleware/
│   ├── question.validation.mjs
│   └── answer.validation.mjs
└── utils/
    └── db.mjs                # Database connection
```

## 🚀 Deployment

1. Set up environment variables for production
2. Configure PostgreSQL connection string
3. Run `npm start` or use a process manager like PM2

## 📄 License

ISC License

## 👨‍💻 Author

JameNori

---

For more information or support, please contact jame_nori@hotmail.com
