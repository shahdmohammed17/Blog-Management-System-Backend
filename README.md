# Users & Blogs Backend

A Node.js backend application for managing users and blogs with MongoDB and JWT authentication.

## Features

- User registration and login with JWT authentication
- Blog creation, reading, updating, and deletion
- Password hashing with bcrypt
- Input validation with Joi
- MongoDB database integration

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **Joi** - Data validation

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd users-blogs-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following:
   ```
   MONGO_URI=mongodb://localhost:27017/your-database-name
   JWT_SECRET=your-jwt-secret-key
   PORT=3000
   ```

4. Start the development server:
   ```
   npm run start:dev
   ```

The server will run on `http://localhost:3000` (or the port specified in your `.env`).

## API Endpoints

### Users
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user

### Blogs
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create a new blog (requires authentication)
- `GET /api/blogs/:id` - Get a specific blog
- `PUT /api/blogs/:id` - Update a blog (requires authentication)
- `DELETE /api/blogs/:id` - Delete a blog (requires authentication)

## Project Structure

```
src/
├── app.controller.js
├── main.js
├── database/
│   ├── connection.js
│   ├── model/
│   │   ├── blog.model.js
│   │   └── user.model.js
│   └── validation/
│       └── user.validation.js
├── module/
│   ├── blog/
│   │   ├── blog.controller.js
│   │   └── blog.service.js
│   └── users/
│       ├── user.controller.js
│       └── user.service.js
└── utils/
    └── jwt.js
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the ISC License.