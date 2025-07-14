import mongoose, {Schema} from "mongoose";
import {IUser} from "../types/user";

const UserSchema = new Schema<IUser>({
    firstName:{type: String, required: true},
    lastName:{type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    avatar: {type: String}
})

const User = mongoose.model<IUser>("User", UserSchema);

export default User;