import {Router} from "express";
import {IRequest, IResponse} from "../../../types";
import {validator} from "../../../middleware/validator";
import {registerValidator} from "../../../validator/auth.vaildator";
import {createUser} from "../../../service/user.service";
import {successResponse} from "../../../utils/baseResponse";
import {CustomError} from "../../../error/custom-error";


const router = Router()

router.post("/", validator(registerValidator), async (req: IRequest, res: IResponse) => {
    try {
        const newUser = await createUser(req.body)
        successResponse({res, status: 201, message: "User created successfully", data: newUser})
    } catch (error) {
        if (error instanceof CustomError) {
            throw error;
        }
        new CustomError(500, "User Creation failed", error);
    }

});

export default router;