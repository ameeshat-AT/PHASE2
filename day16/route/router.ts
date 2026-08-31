import Router from 'express'
import { listTickets, createTicket, viewTicket, statusUpdate, deleteItem } from '../controller/controller'
import { authentication } from '../middleware/auth.middleware';
export const router = Router();
router.get('/tickets',authentication, listTickets);
router.post('/ticket/:id',authentication, createTicket);
router.get('/tickets/:id',authentication, viewTicket);
router.patch('/tickets/:id',authentication, statusUpdate);
router.delete('/tickets/:id', authentication,deleteItem);