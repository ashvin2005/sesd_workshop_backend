import { Document, Model } from 'mongoose';

export interface IBook {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  price: number;
  stock: number;
  isbn: string;
}

export interface BookDocument extends IBook, Document {}

export interface BookModelInterface extends Model<BookDocument> {}
