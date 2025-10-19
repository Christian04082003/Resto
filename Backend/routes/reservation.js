import express from 'express';
import { createReservation, getAllReservations } from '../controller/reservation.js';

const router = express.Router();

// Create a new reservation
router.post('/create', createReservation);

// Get all reservations
router.get('/all', getAllReservations);

export default router;