import { model, Schema, CallbackError } from 'mongoose';
import { UserDocument, UserModelInterface } from '../utils/user.interface';
import * as bcrypt from 'bcryptjs';

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre('save', async function (next: any) {
    if (!this.isModified('password')) {
        return next();
    }
    try {
        const hash = await bcrypt.hash(this.password || '', 10);
        this.password = hash;
        next();
    } catch (error) {
        next(error);
    }
});

const UserModel = model<UserDocument, UserModelInterface>('User', userSchema);

export default UserModel;
