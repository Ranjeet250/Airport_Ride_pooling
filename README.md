
# Smart Airport Ride Pooling System

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,nodejs,express,postgres,prisma,js" />
</p>

A full-stack airport ride-sharing platform designed to
intelligently match passengers into shared vehicles while
considering route optimization, passenger capacity, luggage
constraints, detour tolerance and dynamic pricing.

---

## Project Overview

Traditional airport transportation often results in higher
travel costs and inefficient vehicle utilization.

This project explores an intelligent ride-pooling solution
that groups passengers based on their destinations and
travel constraints, reducing unnecessary travel costs
and improving vehicle utilization.

## Key Features

- Intelligent passenger and ride matching.
- Greedy spatial clustering and route optimization.
- Vehicle seat and luggage capacity management.
- Dynamic fare calculation.
- Passenger detour tolerance validation.
- Ride booking and cancellation.
- Pool rebalancing after cancellation.
- Ride status tracking.
- Queue-based request processing.
- Concurrency handling using in-memory locks.
- Swagger API documentation.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| API Documentation | Swagger, OpenAPI |
| Testing | Jest |
| Deployment Configuration | Render, Vercel |

---

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Express REST API]
    B --> C[Controllers]
    C --> D[Queue Service]
    D --> E[Pool Matching Worker]
    E --> F[Pool Matcher]
    F --> G[Route Optimization]
    F --> H[Pricing Engine]
    F --> I[Lock Manager]
    F --> J[Prisma ORM]
    J --> K[(PostgreSQL)]
```

## Ride Matching Algorithm

The system uses greedy spatial clustering with
incremental route insertion.

1. Receive a passenger ride request.
2. Retrieve available ride pools.
3. Evaluate vehicle capacity and luggage constraints.
4. Simulate inserting the passenger into candidate routes.
5. Validate detour tolerance for existing passengers.
6. Select the feasible pool with the lowest route-cost score.
7. Create a new pool if no suitable pool exists.
8. Calculate the fare and persist the result.

Route optimization uses permutation-based ordering
for small passenger groups.

For a maximum pool size of four passengers, the
route permutation search remains bounded by 4! = 24.

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| POST | `/ride/request` | Request a ride |
| POST | `/ride/cancel` | Cancel a ride |
| GET | `/ride/status/:id` | Retrieve ride status |
| GET | `/ride/pool/:id` | Retrieve pool details |
| GET | `/vehicle/available` | List available vehicles |
| GET | `/pricing/estimate` | Estimate ride fare |
| GET | `/health` | Application health check |
| GET | `/queue/health` | Queue health metrics |

Swagger documentation:

http://localhost:3000/api-docs

---

## Project Structure

```text
Airport_Ride_pooling/
├── backend/
│   ├── docs/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── workers/
│   │   └── index.js
│   └── tests/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── package.json
├── render.yaml
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- PostgreSQL
- Git
- npm

### Clone Repository

```bash
git clone https://github.com/Ranjeet250/Airport_Ride_pooling.git
cd Airport_Ride_pooling
```

### Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and configure the
PostgreSQL database connection.

```bash
npm run db:setup
npm run dev
```

### Frontend Setup

Open another terminal from the repository root.

```bash
cd frontend
npm install
npm run dev
```

---

## Testing

The backend contains Jest tests covering:

- Route optimization.
- Pricing engine.
- Lock management.
- Queue processing.

Run the tests:

```bash
cd backend
npm test
```

---

## Engineering Documentation

- [Backend Documentation](backend/README.md)
- [Low-Level Design](backend/docs/DESIGN.md)
- [OpenAPI Specification](backend/docs/swagger.yaml)
- [Database Schema](backend/prisma/schema.prisma)

---

## Current Limitations and Future Improvements

The current implementation is a demonstration system.

- Replace in-memory locks with distributed Redis locks.
- Introduce distributed background processing using BullMQ.
- Integrate road-network routing instead of Haversine distance.
- Implement production-ready authentication and authorization.
- Expand integration and load testing.

---

## Author

**Ranjeet Yadav**

- [GitHub](https://github.com/Ranjeet250)
- [LinkedIn](https://www.linkedin.com/in/ranjeet-yadav-58b043285/)
- [LeetCode](https://leetcode.com/u/ranjeet_25/)
