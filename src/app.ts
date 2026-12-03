import express from "express"
import cors from "cors"
import authRoute from "./modules/auth/auth.route";
import eventRoute from "./modules/event/event.route";
import bookingRoute from "./modules/booking/booking.route";
const app= express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }))
app.use(express.urlencoded({ extended: true }))

app.use("/api/v1/auth",authRoute);
app.use("/api/v1/events",eventRoute);
app.use("/api/v1/bookings",bookingRoute);

export default app