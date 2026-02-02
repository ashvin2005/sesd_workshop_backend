import { Request, Response, NextFunction } from 'express';
import AuthService from '../services/auth.service';

class AuthController {
    public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userData = req.body;
            const signUpUserData = await AuthService.register(userData);
            res.status(201).json({ message: 'User registered successfully', user: signUpUserData });
        } catch (error) {
            next(error);
        }
    };

    public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userData = req.body;
            const { token, user } = await AuthService.login(userData);
            res.status(200).json({ token, user, message: 'Login successful' });
        } catch (error) {
            next(error);
        }
    };
}

export default new AuthController();
