import AppError from "../../utils/app-error.js";
import { authRepository } from "./auth.repository.js";
import type { SignUpBody } from "./auth.validation.js";
import bcrypt from "bcrypt";

const signUpUser = async (payload: SignUpBody) => {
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

export const authService = {
  signUpUser,
};
