import { z } from "zod";
import { USER_ROLES } from "./auth.interface.js";

const signUpSchema = {
  body: z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(8),
    role: z.enum(USER_ROLES).optional().default("attendee"),
  }),
};

export type SignUpBody = z.infer<typeof signUpSchema.body>;

export const authValidation = {
  signUpSchema,
};
