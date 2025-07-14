import {INext, IRequest, IResponse} from "../types";
import {CustomError} from "../error/custom-error";
import {jwtVerify} from "../utils/jwtHelper";
import User from "../schema/user.schema";

export const authMiddleware = async (req: IRequest, res: IResponse, next: INext) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        throw new CustomError(401, "Unauthorized", {})
    }
    try {
        const user = jwtVerify(token);
        const isValidUser = await User.findById(user.id)
        if (!isValidUser) {
            throw new CustomError(401, "Unauthorized", {})
        }
        req.user = user;
    } catch (error) {
        throw new CustomError(401, "Unauthorized", {})
    }

    next()
}