import {BaseType} from "./base.type";


export interface IUser extends BaseType {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    avatar?: string;
}