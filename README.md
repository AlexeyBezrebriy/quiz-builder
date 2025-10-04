# Quiz Builder Application

A full-stack quiz management application built with Next.js (frontend) and NestJS (backend) with PostgreSQL database.

## Tech Stack

### Frontend

- **Next.js 14+** - React framework with App Router
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **TypeScript** - Type safety
- **CSS Modules** - Modular styling

### Backend

- **NestJS** - Node.js framework
- **PostgreSQL** - Relational database
- **Sequelize** - ORM
- **TypeScript** - Type safety

## Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v14 or higher)

## Database Setup

### 1. Install PostgreSQL

If you haven't installed PostgreSQL, download it from [postgresql.org](https://www.postgresql.org/download/)

### 2. Create Database

Open PostgreSQL terminal (psql) or use pgAdmin and run:

```sql
CREATE DATABASE quiz_db;
```

Or use the command line:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE quiz_db;

# Exit
\q
```

### 3. Configure Database Connection

The backend should have a database configuration file. Update it with your credentials:

**`backend/src/config/database.config.ts`** or **`.env`** :

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=quiz_db
```

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file in the backend root:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=quiz_db
NODE_ENV=development
```

4. Run database migrations (if applicable):

```bash
npm run migration:run
# or
npx sequelize-cli db:migrate
```

5. Start the backend server:

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The backend should now be running on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` file in the frontend root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

4. Start the development server:

```bash
npm run dev
```

The frontend should now be running on `http://localhost:3000`

## Creating Your First Quiz

### Step 1: Start Both Servers

Make sure both backend and frontend are running:

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:3001`

### Step 2: Access the Application

Open your browser and navigate to `http://localhost:3001`

### Step 3: Create a Quiz

1. Click the **"Create Quiz"** button in the navigation
2. Fill in the quiz details:
   - **Title** : e.g., "JavaScript Basics Quiz"
   - **Description** : e.g., "Test your knowledge of JavaScript fundamentals"
3. Add questions by clicking one of the question type buttons:
   - **Multiple Choice** : Select one or more correct answers
   - **True/False** : Choose True or False as the correct answer
   - **Short Answer** : Enter the correct text answer

### Step 4: Example Quiz

**Quiz Title** : JavaScript Fundamentals

**Description** : Test your basic JavaScript knowledge

**Questions** :

1. **Multiple Choice Question** :

- Question: "Which of the following are JavaScript data types?"
- Options:
  - String ✓
  - Number ✓
  - Boolean ✓
  - Character
- Correct Answers: String, Number, Boolean

1. **True/False Question** :

- Question: "JavaScript is a statically typed language"
- Correct Answer: False

1. **Short Answer Question** :

- Question: "What keyword is used to declare a constant in JavaScript?"
- Correct Answer: "const"

### Step 5: Save and View

1. Click **"Save Quiz"** button
2. You'll be redirected to the quiz list
3. Click **"View"** on your quiz to see the details
4. Click **"Delete"** (trash icon) to remove a quiz

## API Endpoints

### Quiz Endpoints

- `GET /quizzes` - Get all quizzes
- `GET /quizzes/:id` - Get quiz by ID
- `POST /quizzes` - Create new quiz
- `DELETE /quizzes/:id` - Delete quiz

### Request Example

**Create Quiz** (`POST /api/quizzes`):

```json
{
  "title": "JavaScript Basics",
  "description": "Test your JS knowledge",
  "questions": [
    {
      "type": "multiple-choice",
      "question": "Which are valid JS types?",
      "options": ["String", "Number", "Integer", "Boolean"],
      "correctAnswer": [0, 1, 3]
    },
    {
      "type": "true-false",
      "question": "JavaScript is compiled",
      "options": ["True", "False"],
      "correctAnswer": 1
    },
    {
      "type": "short-answer",
      "question": "What keyword declares a variable?",
      "options": [],
      "correctAnswer": "var"
    }
  ]
}
```

## Troubleshooting

### Database Connection Issues

If you get database connection errors:

1. Verify PostgreSQL is running:

```bash
# Windows
pg_ctl status

# Mac/Linux
sudo systemctl status postgresql
```

2. Check database exists:

```bash
psql -U postgres -l
```

3. Verify credentials in `.env` file

### Port Already in Use

If port 3000 or 3001 is already in use:

```bash
# Kill process on port 3000 (frontend)
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Or change the port in package.json or .env
```

### Module Not Found Errors

If you get module import errors:

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Or clear Next.js cache
rm -rf .next
npm run dev
```

## Development Commands

### Frontend

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Backend

```bash
npm run start:dev    # Start development server
npm run start:prod   # Start production server
npm run build        # Build TypeScript
npm run test         # Run tests
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:

- Create an issue in the GitHub repository
- Check existing documentation
- Review troubleshooting section above
