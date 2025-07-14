import {INext, IRequest, IResponse} from "../types";
import {CustomError} from "../error/custom-error";

export const errorHandler = (err: unknown, _req: IRequest, res: IResponse, _next: INext) => {
    if (err instanceof CustomError) {
        res.status(err.code).json({
            success: false,
            message: err.message,
            data: err.data,
        });
        return;
    }
    res.status(500).json({
        success: false,
        message: err instanceof Error ? err.message : "An unexpected error occurred",
        data: null,
    });
    return;
};