# Expense Tracker Backend

A RESTful API backend for an expense tracking application built with Express.js and TypeScript.

## Description

This backend service provides API endpoints for managing user authentication and tracking financial transactions. It allows users to register, login, and manage their expenses and income through a secure API.

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Programming language
- **MongoDB** - Database (via Mongoose ODM)
- **JWT** - Authentication mechanism
- **Argon2** - Password hashing
- **Zod** - Schema validation

## Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance (local or cloud)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd expense-tracker-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   PORT=3000 (optional, defaults to 3000)
   ```

## Usage

### Development

To run the application in development mode with hot reloading:

```
npm run dev
```

### Production

To build and run the application in production:

```
npm run build
npm start
```

### Linting and Formatting

```
npm run lint        # Check for linting issues
npm run lint:fix    # Fix linting issues
npm run format      # Format code with Prettier
```

## API Endpoints

### Authentication

- **POST /auth/register** - Register a new user
- **POST /auth/login** - Login and receive JWT token

### Transactions

- **GET /transactions** - Get all transactions for the authenticated user
- **POST /transactions** - Create a new transaction
- **GET /transactions/:id** - Get a specific transaction
- **PUT /transactions/:id** - Update a transaction
- **DELETE /transactions/:id** - Delete a transaction

## Project Structure

```
src/
├── api/            # API routes and controllers
├── config/         # Application configuration
├── constants/      # Constant values
├── error/          # Error handling utilities
├── middleware/     # Express middleware
├── schema/         # Database schemas
├── service/        # Business logic
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
├── validator/      # Input validation
├── main.ts         # Application entry point
```