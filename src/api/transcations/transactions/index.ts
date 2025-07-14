import {Router} from "express";
import {validator} from "../../../middleware/validator";
import {createTransactionValidator, updateTransactionValidator} from "../../../validator/transaction.validator";
import {
    createTransaction, deleteTransaction,
    getAllTransactions,
    getTransactionById,
    updateTransaction
} from "../../../service/transaction.service";
import {IRequest, IResponse} from "../../../types";
import {successResponse} from "../../../utils/baseResponse";
import {CustomError} from "../../../error/custom-error";

const router = Router();

router.post("/", validator(createTransactionValidator), async (req: IRequest, res: IResponse) => {
    const userId = req.user?.id;
    try {
        const transaction = await createTransaction({...req.body, userId})
        successResponse({res, status: 201, message: "Transaction created successfully", data: transaction})
    } catch (e) {
        if (typeof e === typeof Error) {
            throw e
        }
        throw new CustomError(500, "Transaction creation failed", {})
    }
})

router.get("/", async (req: IRequest, res: IResponse) => {
    const userId = req.user?.id;
    try {
        const transactions = await getAllTransactions(userId!)
        successResponse({res, status: 200, message: "Transactions fetched successfully", data: transactions})
    } catch (e) {
        if (typeof e === typeof Error) {
            throw e
        }
        throw new CustomError(500, "Transactions fetching failed", {})
    }
})

router.get("/:id", async (req: IRequest, res: IResponse) => {
    const id = req.params.id
    const userId = req.user?.id;
    if (!id) {
        throw new CustomError(400, "Invalid transaction id", {})
    }
    try {
        const transaction = await getTransactionById(userId!, id)
        successResponse({res, status: 200, message: "Transaction fetched successfully", data: transaction})
    } catch (e) {
        if (typeof e === typeof Error) {
            throw e
        }
        throw new CustomError(500, "Transaction fetching failed", {})
    }
})

router.put("/:id", validator(updateTransactionValidator), async (req: IRequest, res: IResponse) => {
    const id = req.params.id
    const userId = req.user?.id;
    if (!id) {
        throw new CustomError(400, "Invalid transaction id", {})
    }
    try {
        const transaction = await updateTransaction(userId!, id, req.body)
        successResponse({res, status: 200, message: "Transaction updated successfully", data: transaction})
    } catch (e) {
        if (typeof e === typeof Error) {
            throw e
        }
        throw new CustomError(500, "Transaction update failed", {})
    }
})

router.delete("/:id", async (req: IRequest, res: IResponse) => {
    const id = req.params.id
    const userId = req.user?.id;
    if (!id) {
        throw new CustomError(400, "Invalid transaction id", {})
    }
    try {
        const transaction = await deleteTransaction(userId!,id)
        successResponse({res, status: 200, message: "Transaction deleted successfully", data: transaction})
    }catch (e) {
        if (typeof e === typeof Error) {
            throw e
        }
        throw new CustomError(500, "Transaction delete failed", {})
    }
})


export default router;