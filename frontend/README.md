# Avenza – Frontend

The frontend of **Avenza**, a modern e-commerce platform built with React and Tailwind CSS. It provides a responsive and intuitive shopping experience with product discovery, authentication, cart management, wishlist, checkout, and order tracking.

## Live Demo

- **Website:** https://myavenza.onrender.com

## Features

- Responsive design for mobile, tablet, and desktop
- User registration and login
- Google authentication
- OTP-based password reset
- Product browsing and category filtering
- Product search
- Shopping cart management
- Wishlist and favorites
- Buy Now functionality
- Stripe checkout integration
- Order history and tracking
- Product reviews and ratings
- Dark mode and light mode
- Protected routes and authentication-based navigation
- Loading skeletons and animated UI elements

## Tech Stack

- **React.js** – Component-based UI development
- **Vite** – Frontend build tool and development server
- **Tailwind CSS** – Styling and responsive layouts
- **React Router DOM** – Client-side routing
- **Axios** – HTTP requests and API integration
- **Framer Motion** – Animations and transitions
- **Lottie React** – Animation rendering
- **React Icons** – Icon library
- **Context API** – Global state management

## Project Structure

```text
frontend/
├── public/             # Static assets and images
├── src/
│   ├── api/            # API services and requests
│   ├── assets/         # Fonts, animations, and assets
│   ├── components/     # Reusable UI components
│   ├── context/        # Global state management
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Application pages
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main application component
│   ├── index.css       # Global styles
│   └── main.jsx        # Application entry point
├── .env.sample         # Environment variable example
├── package.json
└── vite.config.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kapil9562/Avenza.git
cd Avenza/frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the frontend directory and configure the required environment variables using `.env.sample` as a reference.

### 4. Start Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Backend Integration

The frontend communicates with the Avenza backend through API requests. Ensure the backend server is running and the API base URL is configured correctly in the environment variables.

## Related Project

- **Repository:** https://github.com/kapil9562/Avenza
- **Live Application:** https://myavenza.onrender.com