# 1Fi Assignment - EMI Plan Selector

A full-stack web application that allows users to browse products and select EMI plans. Built with React, Node.js, Express, and MongoDB.

## Setup and Run Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the server directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   NODE_ENV=development
   ```
4. Seed the database with sample data:
   ```bash
   npm run seed:reset
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the client directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:5173 in your browser

## API Endpoints and Example Responses

### Get All Products

```
GET /api/products
```

**Response:**

```json
[
  {
    "_id": "...",
    "name": "iPhone 15 Pro",
    "slug": "iphone-15-pro",
    "description": "...",
    "image": "https://...",
    "variants": [...]
  }
]
```

### Get Single Product

```
GET /api/products/:slug
```

**Response:**

```json
{
  "_id": "...",
  "name": "iPhone 15 Pro",
  "slug": "iphone-15-pro",
  "description": "...",
  "image": "https://...",
  "variants": [
    {
      "storage": "128GB",
      "price": 129900,
      "mrp": 134900
    }
  ]
}
```

### Get EMI Plans for Product Variant

```
GET /api/products/:slug/emiplans
```

**Response:**

```json
[
  {
    "_id": "...",
    "productSlug": "iphone-15-pro",
    "variantKey": "128GB",
    "monthlyPayment": 12990,
    "tenure": 12,
    "interestRate": 0,
    "cashback": "Additional cashback of ₹7,500"
  }
]
```

## Tech Stack Used

### Frontend

- React 18
- Vite
- React Router
- Tailwind CSS
- React Icons
- Axios

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- CORS
- Dotenv

## Schema

### Product

```javascript
{
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  variants: [
    {
      storage: { type: String, required: true },
      price: { type: Number, required: true },
      mrp: { type: Number, required: true }
    }
  ]
}
```

### EMIPlan

```javascript
{
  productSlug: { type: String, required: true },
  variantKey: { type: String, required: true },
  monthlyPayment: { type: Number, required: true },
  tenure: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  cashback: { type: String, required: true }
}
```

## Features

- Browse products with variants
- View detailed product information
- Select from available EMI plans
- Responsive design for all screen sizes
- Real-time plan selection with visual feedback
