import Router from 'express'
import { listTickets, createTicket, viewTicket, statusUpdate, deleteItem } from '../controller/controller'
import { authentication } from '../middleware/auth.middleware';
import {authorization} from '../middleware/authorizeRoles'
export const router = Router();
router.get('/tickets',authentication, listTickets);
router.post('/ticket/:id',authentication,authorization('user','admin'), createTicket);
router.get('/tickets/:id',authentication, viewTicket);
router.patch('/tickets/:id',authentication,authorization('agent','admin'), statusUpdate);
router.delete('/tickets/:id', authentication,authorization('admin'),deleteItem);
