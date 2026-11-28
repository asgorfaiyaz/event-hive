import { env } from "../../config/env.js";
import AppError from "../../utils/app-error.js";
import type {
  IJwtPayload,
  ISignInResponse,
  ISignUpResponse,
  IUser,
} from "./auth.interface.js";
import { authRepository } from "./auth.repository.js";
import type { SignInBody, SignUpBody } from "./auth.validation.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const signUpUser = async (payload: SignUpBody): Promise<ISignUpResponse> => {
  const existingUser = await authRepository.getUserByEmail(payload.email);
  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const newUser = await authRepository.createUser({
    ...payload,
    password: hashedPassword,
  });
  if (!newUser) throw new AppError("Failed to create user", 500);

  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

const signInUser = async (payload: SignInBody): Promise<ISignInResponse> => {
  const user = await authRepository.getUserByEmail(payload.email);
  if (!user) {
    throw new AppError("invalid email or password", 401);
  }

  const matchedPassword = await bcrypt.compare(payload.password, user.password);
  if (!matchedPassword) throw new AppError("invalid email or password", 401);

  // I'm gonna make it reusable later
  const accessToken = jwt.sign(
    { id: user.id, role: user.role } satisfies IJwtPayload,
    env.jwt_secret,
    {
      expiresIn: env.jwt_expires_in!,
    },
  );

  return {
    token: accessToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const authService = {
  signUpUser,
  signInUser,
};
