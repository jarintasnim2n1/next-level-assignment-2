# Project overview

Project Name: EventHive

EventHive is a backend Role based REST API for managing events and booking tickets. here 2 roles "organizer" and "attendee". Organizer can create and manage their own events . Attendee can browse and search events , book tickets and manage their bookings.Every event has a fixed capacity. when a ticket is booked , the available seat count is checked and reduced automatically and the total price is calculated from the ticket price. if a booking is cancelled the seats are returned to the event. access control is managed by using JWT authentication.

# Important Links

Live Deployment: https://event-hive-nine-pied.vercel.app/

GitHub Repository: https://github.com/jarintasnim2n1/next-level-assignment-2

Interview Video: https://drive.google.com/drive/folders/1Qcx7k5vjJXAProGqinamsfm0IOo9OKO7?usp=drive_link

# SETUP INSTRUCTION

1. Clone and install

```bash
git clone https://github.com/jarintasnim2n1/next-level-assignment-2.git

cd eventhive

npm install
```

2. Environment variables

Create a .env file in the project root

```bash
cp .env.example .env
```

.env.example:

```env
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

3. Run the project

```bash
npm run build
```

# API Endpoints

1.POST - /api/v1/auth/register (public)

2.POST - /api/v1/auth/login (public)

3.POST - /api/v1/events (organizer only)

4.GET  - /api/v1/events (public)

5.GET  - /api/v1/events/:id (public)

6.PATCH - /api/v1/events/:id (organizer who created the event)

7.DELETE- /api/v1/events/:id (organizer who created the event)

8.POST - /api/v1/bookings (Attendee or organizer)

9.GET - /api/v1/bookings (any authenticated user)

10.PATCH - /api/v1/bookings/:id/cancel (owner of the booking)