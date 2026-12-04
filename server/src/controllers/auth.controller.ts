import type { Request, Response } from "express";

export const login = (req : Request, res : Response) => {
    return res.status(200).json({message: "Requisição recebida com sucesso!"});
}

export const register = (req : Request, res : Response) => {
    return res.status(200).json({message: "Requisição recebida com sucesso!"});
}