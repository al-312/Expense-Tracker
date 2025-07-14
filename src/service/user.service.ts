import User from "../schema/user.schema";
import {hashPassword} from "../utils/hashPassword";
import {CustomError} from "../error/custom-error";
import {CreateUserType, UpdateUserType} from "../validator/auth.vaildator";

export const createUser = async (userData: CreateUserType) => {
    const existingUser = await User.findOne({email: userData.email})
    if(existingUser){
        throw new CustomError(400, "User already exists", {})
    }
    const hash = await hashPassword(userData.password);
    const user = new User({...userData, password: hash});
    await user.save();
    const {password, ...userWithoutPassword} = user.toObject();
    return userWithoutPassword;
}

export const getUserById = async (userId: string) => {
    const user = await User.findById(userId).select('-password');
    console.log('user', user);
    if (!user) {
        throw new CustomError(404, "User not found", {})
    }
    return user;
}

export const updateUserById = async (userId: string, userData: UpdateUserType) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new CustomError(404, "User not found", {})
    }
    return User.findByIdAndUpdate(userId, userData).select("-password");
}

export const deleteUserById = async (userId: string) => {
   const user = await User.findById(userId)
    if (!user) {
        throw new CustomError(404, "User not found", {})
    }
    return User.findByIdAndDelete(userId).select("-password");
}