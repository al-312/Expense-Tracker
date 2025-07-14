import mongoose, {Schema} from "mongoose";
import {ITransaction} from "../types/transactions";

const transactionSchema = new Schema<ITransaction>({
    amount: {type: Number, required: true},
    title: {type: String, required: true},
    note: {type: String, required: false, default: null},
    userId: {type: Schema.Types.ObjectId, required: true, ref: "User"},
});


const Transaction = mongoose.model<ITransaction>("Transaction", transactionSchema);

export default Transaction