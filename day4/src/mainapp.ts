import express from 'express';
import {router} from './routes.ts';
import { requestLogger } from './middleware/logger.ts';
import { notFoundHandler, globalErrorHandler } from './middleware/error.ts';

const app = express();

// Global Middleware
app.use(express.json());
app.use(requestLogger);

// Mount Restructured Routes
app.use(router);

// Centralized Catch-All Error Handling Handlers
app.use(notFoundHandler);
app.use(globalErrorHandler);

export { app };
