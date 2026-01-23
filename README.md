# News Platform API

A REST API for a news platform built with Express.js, TypeScript, and MySQL. Users can register, login, view articles, and submit their own articles.

## Technology Stack

- **Express.js** with TypeScript
- **MySQL** with mysql2
- **JWT** authentication
- **bcrypt** for password hashing

## Features

- User registration and login
- JWT-based authentication
- Public article viewing
- Protected article submission
- Input validation
- Secure password hashing

## Installation

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm

### Setup Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd development-platforms-ca
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up the database**

Make sure MySQL is running, then create the database:
```bash
mysql -u root -p < database.sql
```

4. **Configure environment variables**

Copy the example file and update with your settings:
```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=news_platform
JWT_SECRET=your_secret_key_here
```

5. **Run the application**

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication

#### Register a New User
```
POST /auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

#### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### Articles

#### Get All Articles (Public)
```
GET /articles
```

**Response (200):**
```json
{
  "articles": [
    {
      "id": 1,
      "title": "Article Title",
      "body": "Article content...",
      "category": "Technology",
      "created_at": "2026-01-23T10:30:00.000Z",
      "submitted_by": 1,
      "submitter_email": "user@example.com"
    }
  ]
}
```

#### Create Article (Protected)
```
POST /articles
Authorization: Bearer <JWT_TOKEN>
```

**Request Body:**
```json
{
  "title": "My Article Title",
  "body": "This is the article content...",
  "category": "Technology"
}
```

**Response (201):**
```json
{
  "message": "Article created successfully",
  "article": {
    "id": 1,
    "title": "My Article Title",
    "body": "This is the article content...",
    "category": "Technology",
    "created_at": "2026-01-23T10:30:00.000Z",
    "submitted_by": 1,
    "submitter_email": "user@example.com"
  }
}
```
