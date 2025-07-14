import * as argon2 from "argon2";
import {CustomError} from "../error/custom-error";

export const hashPassword = async (password: string) => {
    try {
        return await argon2.hash(password, {hashLength: 10});
    } catch (error) {
        throw new CustomError(500, "Password hashing failed", error);
    }
};

export const verifyPassword = async (hash: string, password: string) => {
    try {
        return await argon2.verify(hash, password);

    } catch (error) {
        throw new CustomError(500, "Password verification failed", error);
    }
};
