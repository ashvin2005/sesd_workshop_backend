import { Document, Model } from 'mongoose';

export interface IUser {
  email: string;
  password?: string; 
  username: string;
}

export interface UserDocument extends IUser, Document {
  password?: string; 
}

export interface UserModelInterface extends Model<UserDocument> {}
