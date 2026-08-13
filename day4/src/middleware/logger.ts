import type { Request, Response, NextFunction } from "express";
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
    console.log(`Request type:${req.method}  EndPoint:${req.originalUrl}`);
    next();
}