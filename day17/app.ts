import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import { Logger } from './middleware/logger.ts';
import { router } from './route/router.ts';
import { authRouter } from './route/authRout.ts';
import { notFoundHandler, globalErrorHandler } from './middleware/errors.ts';
import { rateLimiter } from './middleware/ratelimitter.middleware.ts';
import helmet from 'helmet';
export const app = express();

app.use(helmet())//for secure headers
app.use(cors());
//limit the number of request within a perticular intervel of time 

app.use(rateLimiter)
app.use(express.json({ limit: '50mb' }));// Set limit to 50MB(it restrict passing data more than 50 MB)
app.use(Logger);
app.use(router);
app.use(authRouter)
app.use(notFoundHandler);
app.use(globalErrorHandler);
