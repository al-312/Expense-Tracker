import User from "../schema/user.schema";
import {verifyPassword} from "../utils/hashPassword";
import {CustomError} from "../error/custom-error";
import {jwtConvertor} from "../utils/jwtHelper";
import {LoginType} from "../validator/auth.vaildator";

export const login = async (data: LoginType) => {
    const user = await User.findOne({email: data.email});
    if (!user) {
        throw new CustomError(404, "User not found", {});
    }
    const isPasswordValid = await verifyPassword(user.password, data.password);
    if (!isPasswordValid) {
        throw new CustomError(400, "invalid password", {});
    }
    const token = jwtConvertor({id: user._id.toString(), email: user.email});
    return {token};

}