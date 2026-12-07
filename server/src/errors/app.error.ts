import type { Request, Response } from "express";

//HANDLER

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
) => {

    if (err instanceof AppError) {
        return res.status(err.status).json({
            message: err.message,
            data: err.data
        });
    }

    console.error(err);

    return res.status(500).json({
        message: "Erro interno do servidor."
    });
};

//CLASSE

export class AppError extends Error {
    public readonly status: number;
    public readonly data: unknown;

    constructor(
        message: string,
        status: number = 500,
        data: unknown = null
    ) {
        super(message);

        this.name = "AppError";
        this.status = status;
        this.data = data;
    }
}