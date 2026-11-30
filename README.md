Markdown

# E-Commerce REST API (Node.js & Express)

A modular, layered RESTful E-Commerce backend API built with **Node.js** and **Express**, featuring full Product CRUD operations, Order lifecycle management, automated inventory deduction and restocking on order cancellation, input validation, and centralized JSON error handling.

## Architecture

The codebase follows a clean layered separation of concerns:

```text
Routes ──▶ Controllers ──▶ Services ──▶ Data

    Routes (src/routes): Define HTTP endpoints and map requests to controller handlers.

    Controllers (src/controllers): Parse incoming request data, invoke service methods, and format HTTP responses.

    Services (src/services): Enforce business rules, validate inputs, calculate totals, and manage stock integrity.

    Data (src/data): In-memory data stores for products and orders.

Quick Start

    Install dependencies
    Bash

    npm install

    Configure environment variables
    Bash

    cp .env.example .env

    (On Windows PowerShell, you can run Copy-Item .env.example .env)

    Run the development server
    Bash

    npm run dev

The server starts on http://localhost:3000 by default (configurable via PORT in .env).
API Endpoints
Health Check

    GET /health — Returns service health status.

Products

    GET /api/products — List all products.

    GET /api/products/:id — Retrieve a single product by ID.

    POST /api/products — Create a new product (name, price, stock).

    PATCH /api/products/:id — Update product fields (name, price, stock).

    DELETE /api/products/:id — Delete a product by ID.

Orders

    GET /api/orders — List all orders.

    GET /api/orders/:id — Retrieve a single order by ID.

    POST /api/orders — Create a new order (productId, quantity). Validates stock availability, deducts stock automatically, and computes totalPrice on the server.

    PATCH /api/orders/:id/cancel — Cancel a confirmed order and restore the ordered quantity back to product stock.

Example Requests & Responses
Create Order (POST /api/orders)

Request Body:
JSON

{
  "productId": 1,
  "quantity": 3
}

Response (201 Created):
JSON

{
  "message": "Order created",
  "data": {
    "id": 1,
    "productId": 1,
    "productName": "Wireless Mechanical Keyboard",
    "unitPrice": 85,
    "quantity": 3,
    "totalPrice": 255,
    "status": "confirmed",
    "createdAt": "2026-11-29T22:29:42.501Z"
  }
}

Cancel Order & Restore Stock (PATCH /api/orders/:id/cancel)

Response (200 OK):
JSON

{
  "message": "Order cancelled and stock restored",
  "data": {
    "id": 1,
    "productId": 1,
    "productName": "Wireless Mechanical Keyboard",
    "unitPrice": 85,
    "quantity": 3,
    "totalPrice": 255,
    "status": "cancelled",
    "createdAt": "2026-11-29T22:29:42.501Z",
    "cancelledAt": "2026-11-30T14:00:00.000Z"
  }
}

Error Handling

    Unknown routes return 404 with a structured JSON payload ({ "error": "Route not found: ..." }).

    Validation and business-logic errors return appropriate 400 / 404 JSON responses via centralized middleware.
```
