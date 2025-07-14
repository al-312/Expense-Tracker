import {Router} from "express";
import {IRequest, IResponse} from "../../../types";
import {validator} from "../../../middleware/validator";
import {loginValidator} from "../../../validator/auth.vaildator";
import {login} from "../../../service/auth.service";
import {successResponse} from "../../../utils/baseResponse";
import {CustomError} from "../../../error/custom-error";

const router = Router();

router.post("/", validator(loginValidator), async (req: IRequest, res: IResponse) => {
    try {
        const user = await login(req.body)
        successResponse({res, status: 200, message: "User logged in successfully", data: user})
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new CustomError(404, "Login failed", {});
    }
})


export default router;