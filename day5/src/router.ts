import { Router } from 'express'
import { create, list,viewCard,statusUpdate,assignName,deleteToken } from './controller.ts'
export const router = Router();

router.get('/tickets', list);
router.post('/tickets/:id', create);
router.get('/tickets/:id',viewCard)
router.patch('/tickets/:id',statusUpdate);
router.patch('/tickets/:id', assignName);
router.delete('/tickets/:id', deleteToken);
