import express from 'express'
import { router } from './router.ts'
import {Logger} from './middleware/logger.ts'
import { notFoundHandler ,globalErrorHandler} from './middleware/errors.ts';
export const app = express();
app.use(express.json())
app.use(Logger)
app.use(router);
app.use(notFoundHandler)
app.use(globalErrorHandler)