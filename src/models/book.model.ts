import { model, Schema } from "mongoose";
import { BookDocument, BookModelInterface } from "../utils/book.interface";

const bookSchema = new Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: { type: String, required: true },
    publishedYear: { type: Number, required: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    isbn: { type: String, required: true, unique: true }
}, {
    timestamps: true
});

const BookModel = model<BookDocument, BookModelInterface>('Book', bookSchema);

export default BookModel;
