import jwt, {JwtPayload} from 'jsonwebtoken';
import {JWT_EXPIRES_IN, JWT_SECRET} from "../constants/env";

interface IJwtPayload extends JwtPayload {
    id: string;
    email: string;
}

export const jwtConvertor =  (data: IJwtPayload) => {
    console.log(JWT_EXPIRES_IN)
    return jwt.sign(data, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN as jwt.SignOptions['expiresIn']});

}

export const jwtVerify = (token: string) => {
    return jwt.verify(token, JWT_SECRET) as { id: string , email: string };

}