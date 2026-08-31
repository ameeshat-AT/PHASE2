import type { Request, Response, NextFunction } from 'express'
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
    res.status(404).json('404 Page Not Found');
}
export const globalErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).json({ error: "internal server issue", diagonostic: err.message });
}