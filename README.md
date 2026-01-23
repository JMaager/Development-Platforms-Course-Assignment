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

## Testing the API

You can test with cURL, Postman, or Thunder Client.

**Example with cURL:**

Register:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Get articles:
```bash
curl http://localhost:3000/articles
```

Create article (use token from login):
```bash
curl -X POST http://localhost:3000/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Test Article","body":"Article content here","category":"Technology"}'
```

## Project Structure

```
├── src/
│   ├── config/
│   │   └── database.ts       # Database connection
│   ├── controllers/
│   │   ├── authController.ts # Authentication logic
│   │   └── articleController.ts # Article logic
│   ├── middleware/
│   │   └── auth.ts           # JWT middleware
│   ├── routes/
│   │   ├── authRoutes.ts     # Auth endpoints
│   │   └── articleRoutes.ts  # Article endpoints
│   ├── types/
│   │   ├── index.ts          # Type definitions
│   │   └── express.ts        # Extended Express types
│   ├── utils/
│   │   └── validation.ts     # Validation helpers
│   └── server.ts             # Main application
├── database.sql              # Database schema
├── package.json
├── tsconfig.json
└── README.md
```

## Motivation

### Why I Chose Option 1

I chose to build a custom Express.js API because I wanted to really understand how backend systems work from the ground up. Building everything myself - from authentication to database queries - gave me a much better understanding than using a pre-built service would have.

### What I Enjoyed

The most satisfying part was getting authentication working. When I finally got JWT tokens generating and the protected routes working correctly, it felt really rewarding. I also enjoyed working with TypeScript - at first the type system seemed annoying but it actually helped me catch bugs early.

Refactoring the code on Day 6 was also surprisingly fun. Looking back at my earlier code and realizing I was repeating myself a lot, then extracting those validation functions into a utils file made everything so much cleaner.

### What I Found Difficult

Authentication was definitely the hardest part. Understanding how JWT tokens work, how to verify them, and how to use middleware to protect routes took me a while. I had to read the documentation multiple times and watch a couple YouTube tutorials to really get it.

Also, debugging SQL queries was tricky at first. I had a couple issues with the JOIN query for articles where I wasn't getting the submitter email at first. Took me a bit to realize I had the JOIN syntax slightly wrong.

### Custom API vs SaaS (like Supabase)

**Benefits of building a custom API:**
- You understand exactly what's happening at every step
- Complete control over the code and logic
- Can customize anything you want
- Better for learning how things actually work
- No dependency on external services

**Benefits of using SaaS:**
- Much faster to get started
- Don't have to worry about security as much
- Real-time features built in
- Less code to maintain

For this assignment, I'm glad I built the custom API. It was more work but I learned way more about how authentication, databases, and REST APIs actually work. If I was building something quickly for production, Supabase would probably be faster, but for learning purposes, building it myself was definitely the right choice.
