import {CustomError} from "../error/custom-error";
import {INext, IRequest, IResponse} from "../types";
import {AnyZodObject, ZodError} from "zod";

export const validator = (schema: AnyZodObject) => {
    return (req: IRequest, res: IResponse, next: INext) => {
        if (!req.body) {
            throw new CustomError(400, "Request body is required", {});
        }
        try {
            req.body = schema.parse(req.body)
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                throw new CustomError(422, "validation failed", error.errors);
            }
            throw new CustomError(500, "validation failed", error);
        }

    };
};