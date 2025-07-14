import {createTransactionType, updateTransactionType} from "../validator/transaction.validator";
import Transaction from "../schema/transaction.schema";
import {CustomError} from "../error/custom-error";

export const createTransaction = async (data: createTransactionType) => {
    return await Transaction.create(data);

}

export const getAllTransactions = async (userId: string) => {
    return Transaction.find({userId});
}

export const getTransactionById = async (userId: string, id: string) => {
    return Transaction.findOne({_id: id, userId})
}

export const updateTransaction = async (userId: string, id: string, data: updateTransactionType) => {
    const isValidTransaction = await Transaction.findById(id)
    if (!isValidTransaction) {
        throw new CustomError(400, "Invalid transaction", {})
    }
    const isValid = await Transaction.findOne({_id: id, userId})
    if (!isValid) {
        throw new CustomError(400, "Invalid transaction", {})
    }
    return Transaction.findByIdAndUpdate(id, data);

}

export const deleteTransaction = async (userId: string, id: string) => {
    const isValidTransaction = await Transaction.findById(id)
    if (!isValidTransaction) {
        throw new CustomError(400, "Invalid transaction", {})
    }
    const isValid = await Transaction.findOne({_id: id, userId})
    if (!isValid) {
        throw new CustomError(400, "Invalid transaction", {})
    }
    return Transaction.findByIdAndDelete(id);

}