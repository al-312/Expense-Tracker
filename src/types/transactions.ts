import {BaseType} from "./base.type";
import {Types} from "mongoose";

export interface ITransaction extends BaseType {
    title: string
    amount: number
    note?: string
    userId: Types.ObjectId
}