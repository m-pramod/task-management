import jwt from 'jsonwebtoken';
import userRepository from '../repositories/user.repository';
import { UserDocument } from '../models/user.model';
import config from '../config/config';

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
  };
}

export class UserService {
  async signUp(payload: SignUpPayload): Promise<AuthResponse> {
    const existingUser = await userRepository.findByEmail(payload.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const user = await userRepository.create(payload);

    const token = jwt.sign(
      { id: user._id, email: user.email },
      config.jwtSecret,
      { expiresIn: '7d' },
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role || 'user',
      },
    };
  }

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(payload.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await user.comparePassword(payload.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      config.jwtSecret,
      {
        expiresIn: '7d',
      },
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role || 'user',
      },
    };
  }

  async verifyToken(token: string): Promise<{ id: string; email: string }> {
    try {
      const decoded = jwt.verify(token, config.jwtSecret) as {
        id: string;
        email: string;
      };
      return decoded;
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}

export default new UserService();
