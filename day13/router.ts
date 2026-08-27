import Router from 'express'
import { listTickets, createTicket, viewTicket, statusUpdate, deleteItem } from './controller.ts'
export const router = Router();
router.get('/tickets', listTickets);
router.post('/ticket/:id', createTicket);
router.get('/tickets/:id', viewTicket);
router.patch('/tickets/:id', statusUpdate);
router.delete('/tickets/:id', deleteItem);