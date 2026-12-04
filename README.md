# EventHive

## Project Overview

EventHive is a role-based REST API for managing events and booking tickets. It has two roles: `organizer` and `attendee`. Organizers can create and manage their own events. Attendees can browse and search events, book tickets and manage their bookings. Organizers can also book other organizers' events, but not their own.

Every event has a fixed capacity. When tickets are booked, the available seat count is checked and reduced, and the total price is calculated from the ticket price. When a booking is cancelled, the seats are returned to the event. Access control uses JWT authentication.

## Important Links

- Live Deployment: https://event-hive-nine-pied.vercel.app/
- GitHub Repository: https://github.com/jarintasnim2n1/next-level-assignment-2
- Interview Video: https://drive.google.com/drive/folders/1Qcx7k5vjJXAProGqinamsfm0IOo9OKO7?usp=drive_link

## Tech Stack

- Node.js, Express, TypeScript
- PostgreSQL (raw SQL with `pg`)
- JWT (`jsonwebtoken`) and `bcryptjs`

## Setup Instructions

### 1. Clone and install

```bash
git clone https://github.com/jarintasnim2n1/next-level-assignment-2.git
cd next-level-assignment-2
npm install
```

### 2. Environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

```env
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
JWT_SECRET=your_jwt_secret
```

### 3. Build and run

```bash
npm run build
npm start
```

## API Endpoints

Base URL: `https://event-hive-nine-pied.vercel.app`

Protected routes need the header `Authorization: Bearer <JWT_TOKEN>` (or `Authorization: <JWT_TOKEN>`).

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Public | Register a user (default role: `attendee`) |
| POST | `/api/v1/auth/login` | Public | Log in and receive a JWT |

### Events

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/events` | Organizer | Create an event |
| GET | `/api/v1/events` | Public | List all events, newest first |
| GET | `/api/v1/events?search=keyword` | Public | Search by title or description |
| GET | `/api/v1/events/:id` | Public | Get one event with its organizer |
| PATCH | `/api/v1/events/:id` | Organizer who created it | Update an event |
| DELETE | `/api/v1/events/:id` | Organizer who created it | Delete an event with no confirmed bookings |

### Bookings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/bookings` | Logged-in user, not the event's organizer | Book tickets |
| GET | `/api/v1/bookings` | Logged-in user | View own bookings |
| PATCH | `/api/v1/bookings/:id/cancel` | Booking owner | Cancel a booking |

## Request Body Examples

Signup (`POST /api/v1/auth/signup`):

```json
{ "name": "Sarah Connor", "email": "sarah@eventhive.com", "password": "secret123", "role": "organizer" }
```

Create event (`POST /api/v1/events`):

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2027-01-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

Book tickets (`POST /api/v1/bookings`):

```json
{ "event_id": 1, "tickets_booked": 2 }
```

## Response Format

Success:

```json
{ "success": true, "message": "Event created successfully", "data": {} }
```

Error:

```json
{ "success": false, "message": "Event not found" }
```