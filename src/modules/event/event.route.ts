import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";

const eventRoute=Router();

eventRoute.post("/",authMiddleware.verifyToken, authMiddleware.authorizedRoles("organizer"), eventController.createEvent);
eventRoute.get("/",eventController.getAllEvents);
eventRoute.get("/:id",eventController.getEventById);
eventRoute.patch("/:id",authMiddleware.verifyToken, eventController.updateEvent);
eventRoute.delete("/:id",authMiddleware.verifyToken, eventController.deleteEvent);

export default eventRoute