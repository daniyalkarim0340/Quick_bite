import { Router } from 'express';
import {
  createPartnerApplication,
  getPartnerApplications,
  deletePartnerApplication
} from '../controller/partner.controllar.js';
import { authMiddleware } from '../middlewares/authmiddleware.js';
import { role } from '../middlewares/roles.js';

const protectroute = Router();

protectroute.route('/')
  .get(authMiddleware, role, getPartnerApplications)
  .post(authMiddleware, createPartnerApplication); // require authentication to submit partner application

protectroute.route('/:id')
  .delete(authMiddleware, role, deletePartnerApplication);

export default protectroute;