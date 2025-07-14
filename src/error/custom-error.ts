export class CustomError extends Error {
    message: string;
    code: number;
    data: unknown

    constructor(code: number, message: string, data: unknown) {
        super(message);
        this.code = code;
        this.data = data;
        this.message = message;
    }
}