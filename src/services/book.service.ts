import BookRepository from '../repositories/book.repository';
import { BookDocument } from '../utils/book.interface';

class BookService {
    public async createBook(data: Partial<BookDocument>): Promise<BookDocument> {
        return await BookRepository.create(data);
    }

    public async getAllBooks(query: any): Promise<{ books: BookDocument[], total: number, page: number, pages: number }> {
        const { page = 1, limit = 10, search, sort, minPrice, maxPrice, genre } = query;
        const skip = (Number(page) - 1) * Number(limit);
        const filter: any = {};

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { author: { $regex: search, $options: 'i' } },
                { isbn: { $regex: search, $options: 'i' } },
            ];
        }

        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        if (genre) {
            filter.genre = genre;
        }

        const sortOptions: any = {};
        if (sort) {
            const parts = sort.split(':');
            sortOptions[parts[0]] = parts[1] === 'desc' ? -1 : 1;
        } else {
            sortOptions.createdAt = -1; // Default sort by newest
        }

        const books = await BookRepository.findAll(filter, { skip, limit, sort: sortOptions });
        const total = await BookRepository.count(filter);

        return {
            books,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit)),
        };
    }

    public async getBookById(id: string): Promise<BookDocument | null> {
        return await BookRepository.findById(id);
    }

    public async updateBook(id: string, data: Partial<BookDocument>): Promise<BookDocument | null> {
        return await BookRepository.update(id, data);
    }

    public async deleteBook(id: string): Promise<BookDocument | null> {
        return await BookRepository.delete(id);
    }
}

export default new BookService();
