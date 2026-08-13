import { Router } from 'express';
import { getUsers, getUser, createUser, deleteUser, changeUser } from './controller.ts';

export const router = Router();

router.get('/tasks', getUsers);
router.post('/tasks', createUser);
router.get('/tasks/:id', getUser);
router.patch('/tasks/:id', changeUser);
router.delete('/tasks/:id', deleteUser);

