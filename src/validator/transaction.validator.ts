import {z} from "zod";

export const createTransactionValidator = z.object({
    title: z.string(),
    amount: z.number(),
    note: z.string().optional(),
})

export const updateTransactionValidator = z.object({
    title: z.string().optional(),
    amount: z.number().optional(),
    note: z.string().optional(),
})


export type createTransactionType = z.infer<typeof createTransactionValidator>
export type updateTransactionType = z.infer<typeof updateTransactionValidator>