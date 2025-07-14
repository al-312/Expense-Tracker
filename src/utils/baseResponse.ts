import {IResponse} from "../types";

type IBaseResponse = {
    res: IResponse
    status: number;
    message: string;
    data?: unknown;
}

type SuccessResponse = IBaseResponse & { status?: number };


const baseResponse = ({res, status, data = {}, message}: IBaseResponse) => {
    return res.status(status).json({
        status,
        message,
        data,
    });
};


export const successResponse = ({res, message, data, status = 200}: SuccessResponse) => {
    baseResponse({res, data, message, status})
}