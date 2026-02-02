import BookModel from '../models/book.model';
import BookRepository from '../repositories/book.repository';
import { BookDocument } from '../utils/book.interface';

class BookService {
    public async create(data: Partial<BookDocument>): Promise<BookDocument> {
        return await BookModel.create(data);
    }

    public async findAll(filter: any, options: any = {}): Promise<BookDocument[]> {
        return await BookModel.find(filter, null, options);
    }

    public async findById(id: string): Promise<BookDocument | null> {
        return await BookModel.findById(id);
    }

    public async update(id: string, data: any): Promise<BookDocument | null> {
        return await BookModel.findByIdAndUpdate(id, data, { new: true });
    }

    public async delete(id: string): Promise<BookDocument | null> {
        return await BookModel.findByIdAndDelete(id);
    }

    public async count(filter: any): Promise<number> {
        return await BookModel.countDocuments(filter);
    }
}

export default new BookService();
