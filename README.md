# TodoApp Backend

This is the backend API for the TodoApp, a simple task management application developed with NestJS and PostgreSQL.

## Features

- RESTful API for tasks management
- CRUD operations (Create, Read, Update, Delete)
- Data validation
- PostgreSQL database with TypeORM
- Swagger API documentation

## Tech Stack

- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- Class Validator for DTO validation
- Swagger for API documentation

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your PostgreSQL database (the app will create the tables automatically with TypeORM synchronize)
4. Configure your database connection in `src/app.module.ts` or through environment variables:
   - `DB_HOST`
   - `DB_PORT`
   - `DB_USERNAME`
   - `DB_PASSWORD`
   - `DB_DATABASE`
5. Start the development server:
   ```bash
   npm run start:dev
   ```
   This will start the API at http://localhost:5000

### Building for Production

```bash
npm run build
```

This will generate compiled JavaScript files in the `dist` directory.

## API Endpoints

| Method | Endpoint     | Description           |
|--------|-------------:|----------------------:|
| GET    | /api/tasks   | Get all tasks         |
| GET    | /api/tasks/:id | Get task by ID      |
| POST   | /api/tasks   | Create a new task     |
| PUT    | /api/tasks/:id | Update a task       |
| DELETE | /api/tasks/:id | Delete a task       |

## API Documentation

The API is documented using Swagger. When the server is running, you can access the documentation at:

http://localhost:5000/api/docs

## Project Structure

```
src/
├── tasks/                    # Tasks module
│   ├── dto/                  # Data Transfer Objects
│   │   ├── create-task.dto.ts # DTO for creating tasks
│   │   └── update-task.dto.ts # DTO for updating tasks
│   ├── entities/             # Entity definitions
│   │   └── task.entity.ts    # Task entity for TypeORM
│   ├── tasks.controller.ts   # API endpoints definition
│   ├── tasks.service.ts      # Business logic for tasks
│   └── tasks.module.ts       # Module definition
├── app.module.ts             # Main application module
└── main.ts                   # Application entry point
```

## Environment Configuration

Default database configuration is set to connect to a local PostgreSQL instance. For production, make sure to set the appropriate environment variables.