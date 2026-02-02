import { Request, Response, NextFunction } from 'express';
import BookService from '../services/book.service';

class BookController {
    public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data = req.body;
            if (!data.title || !data.author || !data.isbn || !data.price) {
                 res.status(400).json({ message: 'Missing required fields' });
                 return;
            }
            const book = await BookService.createBook(data);
            res.status(201).json(book);
        } catch (error: any) {
            if (error.code === 11000) {
                 res.status(409).json({ message: 'Book with this ISBN already exists' });
                 return;
            }
            next(error);
        }
    };

    public getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const result = await BookService.getAllBooks(req.query);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    };

    public getOne = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            const book = await BookService.getBookById(id as string);
            if (!book) {
                 res.status(404).json({ message: 'Book not found' });
                 return;
            }
            res.status(200).json(book);
        } catch (error) {
            next(error);
        }
    };

    public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            const data = req.body;
            const book = await BookService.updateBook(id as string, data);
            if (!book) {
                 res.status(404).json({ message: 'Book not found' });
                 return;
            }
            res.status(200).json(book);
        } catch (error) {
            next(error);
        }
    };

    public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            const book = await BookService.deleteBook(id as string);
            if (!book) {
                 res.status(404).json({ message: 'Book not found' });
                 return;
            }
            res.status(200).json({ message: 'Book deleted successfully' });
        } catch (error) {
            next(error);
        }
    };
}

export default new BookController();
