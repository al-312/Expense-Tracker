import {Document, Types} from "mongoose"

export interface BaseType extends Document {
   _id : Types.ObjectId
}