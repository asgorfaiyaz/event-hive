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
