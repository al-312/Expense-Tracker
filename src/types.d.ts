import {Request, Response, NextFunction} from 'express';

export interface IResponse extends Response {
}

export interface IRequest extends Request {
    user?:{id :string,  email:string};
}

export interface INext extends NextFunction {
}
