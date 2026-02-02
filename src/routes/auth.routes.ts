import { Router } from 'express';
import AuthController from '../controllers/auth.controller';
import { Routes } from '../utils/route.Interface';

class AuthRoute implements Routes {
    public path = '/auth';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.post(`${this.path}/register`, AuthController.register);
        this.router.post(`${this.path}/login`, AuthController.login);
    }
}

export default AuthRoute;
