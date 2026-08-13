import type { Request, Response, NextFunction } from "express";
export const notFoundHandler = (req: Request, res: Response): void => {
    res.status(404).json({ error: `can n't ${req.method} ${req.originalUrl}-Route note found` })
}
export const globalErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction): void => {
    console.log(err.message);
    res.status(500).json({ error: "Internal Server Error", diagonostic: err.message })
}