import { Router } from 'express';
const riderpartner = Router();
import {
  createRiderApplication,
  getAllRiders,
  deleteRider
} from '../controller/rider.controllar.js';
import { authMiddleware } from '../middlewares/authmiddleware.js';
import { role } from '../middlewares/roles.js';

// Public Route
riderpartner.post('/apply', authMiddleware, createRiderApplication);

// Admin Routes (Add your protect/admin middleware here)
riderpartner.get('/', authMiddleware, role, getAllRiders);
riderpartner.delete('/:id', authMiddleware, role, deleteRider);

export default riderpartner;