import { Request, Response } from 'express';
import userService from '../services/user.service';
import { signUpSchema, loginSchema } from '../validators/user.validators';

export const signUp = async (req: Request, res: Response) => {
  try {
    const validationResult = signUpSchema.safeParse(req);
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validationResult.error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        })),
      });
    }

    const { name, email, password, role } = validationResult.data.body;

    const result = await userService.signUp({ name, email, password, role });

    return res.status(201).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return res.status(400).json({ error: message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validationResult = loginSchema.safeParse(req);
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validationResult.error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        })),
      });
    }

    const { email, password } = validationResult.data.body;

    const result = await userService.login({ email, password });

    return res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return res.status(401).json({ error: message });
  }
};
