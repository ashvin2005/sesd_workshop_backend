import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

interface DataStoredInToken {
    _id: string;
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
        const secret = process.env.JWT_SECRET || 'secretKey';
        const token = authHeader.split(' ')[1]; // Bearer <token>
        
        try {
            const verificationResponse = jwt.verify(token, secret) as DataStoredInToken;
             next();
        } catch (error) {
            next(new Error('Wrong authentication token'));
        }
    } else {
        next(new Error('Authentication token missing'));
    }
};
