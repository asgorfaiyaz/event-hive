export const USER_ROLES = ["attendee", "organizer"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
}

export interface IJwtPayload {
  id: number;
  role: UserRole;
}

export interface ISignUpResponse extends Omit<IUser, "password"> {}

export interface ISignInResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: UserRole;
  };
}
