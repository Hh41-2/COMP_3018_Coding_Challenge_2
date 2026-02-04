import express, {Router} from "express";
 import { createEvent, deleteEvent, getAllEvent, getEventById, getEventWithPopularity, healthCheck, updateEvent } from "../controllers/eventController";

const router: Router = express.Router();

router.get("/health", healthCheck);
router.get("/events", getAllEvent);
router.get("/events/:id", getEventById);
router.get("/events/:id/popularity", getEventWithPopularity);
router.post("/events", createEvent);
router.put("/events:id", updateEvent);
router.delete("/events/:id", deleteEvent);

export default router;