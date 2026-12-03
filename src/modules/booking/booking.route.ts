import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { bookingController } from './booking.controller';

const bookingRoute= Router();

bookingRoute.post("/",authMiddleware.verifyToken,authMiddleware.authorizedRoles("attendee","organizer"), bookingController.createBooking);
bookingRoute.get("/", authMiddleware.verifyToken, bookingController.getMyBooking);
bookingRoute.patch("/:id/cancel",authMiddleware.verifyToken, bookingController.cancelBooking);

export default bookingRoute;