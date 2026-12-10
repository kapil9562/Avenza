# Avenza – Backend

The backend of **Avenza**, a full-stack e-commerce platform built with Node.js, Express.js, and MongoDB. It provides RESTful APIs to power authentication, product management, shopping cart, wishlist, orders, payments, and administrative operations.

## Features

### Authentication & User Management
- User registration and login
- JWT-based authentication
- Secure cookie-based session handling
- Google authentication
- OTP-based password reset
- Protected routes and authorization

### Product Management
- Fetch and manage products
- Product category filtering
- Product details and search
- Product reviews and ratings
- Admin product management

### Shopping & Orders
- Shopping cart management
- Wishlist and favorite products
- Buy Now functionality
- Order creation and management
- Order status tracking
- Admin order management

### Payment Integration
- Stripe checkout integration
- Payment processing
- Order and payment workflow

### Additional Capabilities
- RESTful API architecture
- MongoDB database integration
- File uploads using Multer
- Centralized error handling
- Environment-based configuration

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **JWT** – Authentication
- **Cookie Parser** – Cookie handling
- **Multer** – File upload handling
- **Stripe** – Payment processing

## Project Structure

```text
backend/
├── src/
│   ├── controllers/    # Request handling and business logic
│   ├── routes/         # API route definitions
│   ├── models/         # Database models
│   ├── middleware/     # Authentication and validation
│   ├── config/         # Database and service configuration
│   └── utils/          # Helper functions
├── index.js            # Application entry point
├── package.json
├── package-lock.json
└── .env.sample         # Environment variable example
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kapil9562/Avenza.git
cd Avenza/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory using `.env.sample` as a reference.

Configure the required values, such as:

- Server port
- MongoDB connection URI
- JWT secret
- Frontend origin
- Google OAuth credentials
- Stripe API credentials

Never commit your actual `.env` file or expose secret credentials.

### 4. Start the Development Server

```bash
npm run dev
```

If a development script is not configured, use:

```bash
node index.js
```

### 5. Start in Production

```bash
npm start
```

## API Integration

The backend exposes RESTful APIs consumed by the Avenza frontend for user authentication, product operations, cart management, wishlist, orders, and payments.

Make sure MongoDB is connected and all required environment variables are configured before starting the server.

## Related Project

- **Repository:** https://github.com/kapil9562/Avenza
- **Live Application:** https://myavenza.onrender.com