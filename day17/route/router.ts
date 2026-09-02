import Router from 'express'
import { listTickets, createTicket, viewTicket, statusUpdate, deleteItem } from '../controller/controller'
import { authentication } from '../middleware/auth.middleware';
import { authorization } from '../middleware/authorizeRoles';
import {validate} from '../middleware/validation.middleware'
import {paginationQuerySchma,createTicketSchema,ticketParamSchema,changeTicketStatusSchema} from '../ticketschema'
export const router = Router();
router.get('/tickets', validate({query:paginationQuerySchma}),authentication, listTickets);
router.post('/ticket/:id',validate({body:createTicketSchema}), authentication, authorization('user', 'admin'), createTicket);
router.get('/tickets/:id', validate({params:ticketParamSchema}),authentication, viewTicket);
router.patch('/tickets/:id', validate({params:ticketParamSchema,body:changeTicketStatusSchema}),authentication, authorization('agent', 'admin'), statusUpdate);
router.delete('/tickets/:id', validate({params:ticketParamSchema}),authentication, authorization('admin'), deleteItem);
