import { Router } from 'express';
import BookController from '../controllers/book.controller';
import { Routes } from '../utils/route.Interface';
import { authMiddleware } from '../middlewares/auth.middleware';

class BookRoute implements Routes {
    public path = '/books';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}`, BookController.getAll);
        this.router.get(`${this.path}/:id`, BookController.getOne);
        this.router.post(`${this.path}`, authMiddleware, BookController.create);
        this.router.put(`${this.path}/:id`, authMiddleware, BookController.update);
        this.router.delete(`${this.path}/:id`, authMiddleware, BookController.delete);
    }
}

export default BookRoute;
