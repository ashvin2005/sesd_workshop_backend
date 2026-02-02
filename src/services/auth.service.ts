import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import UserRepository from '../repositories/user.repository';
import { UserDocument } from '../utils/user.interface';
import { Request } from 'express';

interface DataStoredInToken {
    _id: string;
}

class AuthService {
    public async register(userData: Partial<UserDocument>): Promise<UserDocument> {
        if (await UserRepository.findOne({ email: userData.email })) {
            throw new Error('User with that email already exists');
        }
        return await UserRepository.create(userData);
    }

    public async login(userData: Partial<UserDocument>): Promise<{ token: string; user: UserDocument }> {
        const user = await UserRepository.findOne({ email: userData.email });
        if (!user) {
            throw new Error('User not found');
        }

        const isPasswordMatching = await bcrypt.compare(userData.password!, user.password!); 
        if (!isPasswordMatching) {
             throw new Error('Password mismatch');
        }

        const token = this.createToken(user);
        
        const userResponse = user.toObject();
        delete userResponse.password;

        return { token, user: userResponse as UserDocument };
    }

    private createToken(user: UserDocument): string {
        const expiresIn = 60 * 60; // an hour
        const secret = process.env.JWT_SECRET || 'secretKey'; // Fallback for dev
        const dataStoredInToken: DataStoredInToken = {
            _id: (user._id as unknown) as string,
        };
        return jwt.sign(dataStoredInToken, secret, { expiresIn });
    }
}

export default new AuthService();
