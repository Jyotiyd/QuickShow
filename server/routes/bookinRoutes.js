import express from "express";
import { createBooking, getOcccupiedSeats } from "../controllers/bookingControlers.js";

const bookingRouter=express.Router();
bookingRouter.post('/create',createBooking);
bookingRouter.get('/seats/:showId',getOcccupiedSeats);

export default bookingRouter;