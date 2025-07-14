import {Router} from "express";
import {IRequest, IResponse} from "../../../types";
import {authMiddleware} from "../../../middleware/auth.middleware";
import {deleteUserById, getUserById, updateUserById} from "../../../service/user.service";
import {successResponse} from "../../../utils/baseResponse";
import {validator} from "../../../middleware/validator";
import {updateUserValidator} from "../../../validator/auth.vaildator";
import {CustomError} from "../../../error/custom-error";

const router = Router()

router.get("/", authMiddleware, async (req: IRequest, res: IResponse) => {
    try {
        const user = await getUserById(req.user?.id!)
        successResponse({res, message: "Profile fetched successfully", data: user, status: 200})
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new CustomError(500, "profile failed", {});
    }
})

router.put("/", validator(updateUserValidator), async (req: IRequest, res: IResponse) => {
    const userId = req.user?.id
    try {
        const updatedUser = await updateUserById(userId!, req.body)
        successResponse({res, message: "User updated successfully", data: updatedUser, status: 200})
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new CustomError(500, "User updated failed", {});
    }
})

router.delete("/", authMiddleware, async (req: IRequest, res: IResponse) => {
    try {
        const userId = req.user?.id
        const deletedUser = await deleteUserById(userId!)
        successResponse({res, message: "User deleted successfully", data: deletedUser, status: 200})
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new CustomError(500, "User remove failed", {});
    }
})

export default router