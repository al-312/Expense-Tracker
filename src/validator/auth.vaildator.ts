import * as zod from "zod";

export const registerValidator = zod.object({
    firstName: zod.string().min(2).max(50),
    lastName: zod.string().min(2).max(50),
    email: zod.string().email(),
    password: zod.string().min(8).max(100),
    avatar: zod.string().optional(),
})

export const loginValidator = zod.object({
    email: zod.string().email(),
    password: zod.string().min(8).max(100),
})

export const updateUserValidator = zod.object({
    email: zod.string().email(),
    firstName: zod.string().min(2).max(50),
    lastName: zod.string().min(2).max(50),
    avatar: zod.string().optional(),
})

export type LoginType = zod.infer<typeof loginValidator>;
export type CreateUserType = zod.infer<typeof registerValidator>;
export type UpdateUserType = zod.infer<typeof updateUserValidator>;
