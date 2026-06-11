# EstateHub — Premium Real Estate Platform

A full-stack luxury real estate listings website featuring a premium glassmorphism UI, smooth animations, dark/light mode, and a REST API powered by JSON data.

![EstateHub](https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=400&fit=crop)

## Project Overview

EstateHub is a portfolio-worthy real estate platform inspired by modern luxury SaaS design. It includes property browsing, detailed listings, agent profiles, contact forms, property comparison, favorites, and recently viewed tracking — all wrapped in a responsive, animated UI.

## Features

### Frontend
- **7 Pages**: Home, Properties, Property Details, Agents, About, Contact, 404 (+ Compare)
- **Premium UI**: Glassmorphism, gradient mesh backgrounds, glowing elements
- **Dark/Light Mode**: Toggle with localStorage persistence
- **Animations**: Framer Motion page transitions, scroll reveals, 3D card tilt, counters
- **Property Tools**: Search, filters, sorting, pagination, comparison (up to 3)
- **User Features**: Favorites/wishlist, recently viewed properties
- **UX Enhancements**: Custom cursor, scroll progress bar, back-to-top, skeleton loaders

### Backend
- RESTful API serving luxury property and agent data from JSON files
- Filtering, sorting, search, and pagination support
- No database required

## Technologies Used

| Layer    | Stack                                              |
|----------|----------------------------------------------------|
| Frontend | React 18, Vite, React Router, Axios, Framer Motion |
| Styling  | Normal CSS with CSS Variables (no Tailwind)        |
| Icons    | React Icons                                        |
| Backend  | Node.js, Express.js, CORS, dotenv                  |
| Data     | JSON files                                         |

## Folder Structure

```
REAL-ESTATE WEBSITE/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   ├── Hero/
│   │   │   ├── SearchBar/
│   │   │   ├── PropertyCard/
│   │   │   ├── PropertyGrid/
│   │   │   ├── PropertyFilters/
│   │   │   ├── PropertyGallery/
│   │   │   ├── AgentCard/
│   │   │   ├── ThemeToggle/
│   │   │   ├── Loader/
│   │   │   └── ...
│   │   ├── pages/          # Route-level page components
│   │   ├── context/        # React Context (theme, favorites, etc.)
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API service layer
│   │   ├── utils/          # Helper functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css       # Global styles & CSS variables
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── data/
│   │   ├── properties.json
│   │   └── agents.json
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+ and npm

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

Backend `.env` (already included):
```
PORT=5000
```

### 3. Generate Data (first run or reset)

```bash
cd backend
npm run generate-data
```

This creates **52 Indian luxury properties** and **15 agents** across Chennai, Bangalore, Hyderabad, Mumbai, Pune, Delhi, Gurgaon, and Noida.

### 4. Run the Application

Open two terminal windows:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

| Method | Endpoint                    | Description                          |
|--------|-----------------------------|--------------------------------------|
| GET    | `/api/health`               | Health check                         |
| GET    | `/api/properties`           | List properties (filter/sort/page)   |
| GET    | `/api/properties/:id`       | Single property with agent & similar   |
| GET    | `/api/featured-properties`  | Featured property listings           |
| GET    | `/api/agents`               | List all agents                      |
| GET    | `/api/agents/:id`           | Single agent with their properties   |

### Query Parameters for `/api/properties`

| Parameter    | Description                          |
|--------------|--------------------------------------|
| `search`     | Search by title, location, or city   |
| `location`   | Filter by location                   |
| `type`       | Property type (Villa, Penthouse...)  |
| `bedrooms`   | Minimum bedrooms                     |
| `listingType`| Buy or Rent                          |
| `minPrice`   | Minimum price                        |
| `maxPrice`   | Maximum price                        |
| `sort`       | price-asc, price-desc, newest, area-desc |
| `page`       | Page number (default: 1)             |
| `limit`      | Items per page (default: 6)          |

### Example Requests

```bash
# Get all properties
curl http://localhost:5000/api/properties

# Filter luxury villas in Beverly Hills
curl "http://localhost:5000/api/properties?type=Villa&location=Beverly%20Hills&sort=price-desc"

# Get a single property
curl http://localhost:5000/api/properties/1

# Get featured properties
curl http://localhost:5000/api/featured-properties

# Get all agents
curl http://localhost:5000/api/agents
```

## Build for Production

```bash
# Build frontend
cd frontend
npm run build

# Preview production build
npm run preview
```

## License

This project is created for educational and portfolio purposes.
