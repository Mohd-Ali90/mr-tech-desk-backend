# Mr. Tech Desk Backend API

## Overview

This repository contains the Node.js, Express and MongoDB backend for **Mr. Tech Desk**.

## Related Links

- **Backend API:** https://mr-tech-desk-backend.onrender.com/
- **Frontend Application:** https://mr-tech-desk-frontend.netlify.app/
- **Frontend Repository:** https://github.com/Mohd-Ali90/mr-tech-desk-frontend

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens or session authentication
- bcrypt
- dotenv
- Morgan


## Features

- User registration
- User login and logout
- Authentication middleware
- CRUD API endpoints
- Request validation
- MongoDB relationships
- Rate Limiting
- Clear Error Handling with proper status codes
- Role-based or ownership-based authorization


## Project Structure

```text
|   .env
|   .gitignore
|   package-lock.json
|   package.json
|   README.md
|   server.js
|   
+---config
|       db.js
|       
+---controllers
|       auth.controller.js
|       ticket.controller.js
|       
+---middleware
|       checkRole.js
|       rateLimiters.js
|       validateObjectId.js
|       verifyToken.js
|       
+---models
|       Reply.js
|       Ticket.js
|       User.js
```

### Folder Responsibilities

| Folder        | Purpose                                         |
| ------------- | ----------------------------------------------- |
| `config`      | Database and application configuration          |
| `controllers` | HTTP request and response handling              |
| `middleware`  | Authentication, validation and error middleware |
| `models`      | Mongoose schemas and models                     |
| `routes`      | Express route definitions                       |
| `server.js`   | Database connection and server startup          |

## Getting Started

### Prerequisites

Install:

- node.js
- MongoDB locally or a MongoDB Atlas account

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Mohd-Ali90/mr-tech-desk-backend
cd mr-tech-desk-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create `.env` in the root directory:

```env
PORT=3000
MONGODB_URI=your-connection-string
CLIENT_URL=http://localhost:5173
JWT_SECRET=unique-password-no-one-would-guess
```


### 4. Start the development server

```bash
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

## Database Models

### User

| Field         | Type   | Rules                             |
|---------------|--------|-----------------------------------|
| "username"    | String | required , unique,trimmed         |
| "password"    | String | required                          |
| "email"       | String | required, unique, lowcase,trimmed |
| "phoneNumber" | Number | default:0                         |
| "role"        | String | admin or tech or customer         |

### Ticket

| Field            | Type     | Rules                            |
|------------------|----------|----------------------------------|
| "title"          | String   | required, trimmed, maxLength: 50 |
| "description"    | String   | required, maxLength:200          |
| "affectedDevice" | String   | maxLength:50                     |
| "severity"       | String   | Low or Moderate or High          |
| "supportingLink" | String   | -                                |
| "isApproved"     | String   | Pending or Approved or Rejected  |
| "status"         | String   | Open or Closed                   |
| "author"         | ObjectId | ref User                         |



## Entity Relationships

![ERD diagram](image.png)



## API Base URL

Local development:

```text
http://localhost:3000
```

Production:

```text
https://mr-tech-desk-backend.onrender.com/
```

## Endpoints

### Tickets

| Method | Endpoint                           | Access     | Description           |
|--------|------------------------------------|------------|-----------------------|
| POST   | /tickets                           | Authorized | Create a ticket       |
| GET    | /                                  | Technician | List all tickets      |
| GET    | tickets/:ticketId                  | Authorized | Show ticket details   |
| PUT    | tickets/:ticketId                  | Technician | Update ticket         |
| DELETE | tickets/:ticketId                  | Authorized | Delete ticket         |
| POST   | tickets/:ticketId/replies          | Authorized | Create a reply        |
| DELETE | tickets/:ticketID/replies/:replyId | Authorized | Delete a reply        |
| GET    | tickets/my-tickets                 | Authorized | List personal tickets |

### Auth

| Method | Endpoint     | Access     | Description         |
|--------|--------------|------------|---------------------|
| POST   | auth/sign-up | Public     | Register an account |
| POST   | auth/sign-in | Public     | Sign in             |
| GET    | auth/        | Admin      | Get all users       |
| GET    | auth/:userId | Admin      | Get one user        |
| PUT    | auth/:userId | Admin      | Update a user       |
| DELETE | auth/:userId | Admin      | Delete a user       |
| GET    | auth/me      | Authorized | User verification   |



## Status Codes
Use these or any other status codes you implemented

| Status | Meaning in this API                |
| -----: | ---------------------------------- |
|  `200` | Successful request                 |
|  `201` | Resource created                   |
|  `204` | Successful deletion with no body   |
|  `400` | Invalid request                    |
|  `401` | Authentication required or invalid |
|  `403` | Authenticated but not permitted    |
|  `404` | Resource not found                 |
|  `409` | Resource conflict                  |
|  `429` | Too many requests                  |
|  `500` | Unexpected server error            |




## Future Enhancements
1. Email verification for users
2. Reset password functionality

## Team Members

| Name             | Github                                    | Responsibilities                            |
|------------------|-------------------------------------------|---------------------------------------------|
| Nasser Ebrahim   | https://github.com/nasserebrahim321-cyber | -Authentication -User Model -User Routes    |
| Mohamed Ali Naji | https://github.com/Mohd-Ali90             | -Ticket Model -Ticket Routes -Documentation |


## Credits
