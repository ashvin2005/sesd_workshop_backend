import { Request, Response, NextFunction } from 'express';

export const errorMiddleware = (error: any, req: Request, res: Response, next: NextFunction) => {
    const status = error.status || 500;
    const message = error.message || 'Something went wrong';
    console.error(`[Error] ${status} - ${message}`);
    res.status(status).json({
        status,
        message,
    });
};
