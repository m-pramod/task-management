import User, { UserDocument } from '../models/user.model';

export class UserRepository {
  async create(userData: {
    name: string;
    email: string;
    password: string;
    role?: 'user' | 'admin';
  }): Promise<UserDocument> {
    const user = new User(userData);
    return await user.save();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return await User.findOne({ email });
  }

  async findById(id: string): Promise<UserDocument | null> {
    return await User.findById(id);
  }

  async getUserById(
    id: string,
  ): Promise<Omit<UserDocument, 'password'> | null> {
    return (await User.findById(id).select('-password')) as Omit<
      UserDocument,
      'password'
    > | null;
  }

  async findAll(): Promise<UserDocument[]> {
    return await User.find();
  }
}

export default new UserRepository();
