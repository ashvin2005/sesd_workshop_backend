import mongoose, { UpdateQuery, QueryOptions } from 'mongoose';
import UserModel from '../models/user.model';
import { UserDocument } from '../utils/user.interface';

class UserRepository {
    public async create(data: Partial<UserDocument>): Promise<UserDocument> {
        return await UserModel.create(data);
    }

    public async findOne(filter: any): Promise<UserDocument | null> {
        return await UserModel.findOne(filter);
    }

    public async findById(id: string): Promise<UserDocument | null> {
        return await UserModel.findById(id);
    }
}

export default new UserRepository();
