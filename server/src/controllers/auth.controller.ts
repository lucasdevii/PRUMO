import type { Request, Response } from "express";
import type { AuthData, ErrorsCatch, AuthResponseHttp } from "../types/user/auth.types.ts";
import { emailValidator, passwordValidator } from "../validators/user/auth.validators.ts";
import { AppError } from "../errors/app.error.ts";

export const login = (req : Request, res : Response) => {
    const userData : AuthData = {
        email: req.body.email,
        password: req.body.password
    };
       
    const errors: ErrorsCatch = {
        passwordErrors: [],
        emailErrors: []
    }
        
    const response: AuthResponseHttp = {
        valid: false,
        errors: errors,
        message: "Erro."
    }

    errors.passwordErrors = passwordValidator(userData.password);
    errors.emailErrors = emailValidator(userData.email);
    response.valid = true && !errors.emailErrors.length || !errors.passwordErrors.length;

    if(!response.valid){
        throw new AppError("Erro de semântica da senha ou email digitado.", 422, errors)
    }

    
    response.message = "Login realizado com sucesso!";

    return res.status(200).json({message: response});
}

export const register = (req : Request, res : Response) => {
    const userData : AuthData = {
        email: req.body.email,
        password: req.body.password
    };
       
    const errors: ErrorsCatch = {
        passwordErrors: [],
        emailErrors: []
    }
        
    const response: AuthResponseHttp = {
        valid: false,
        errors: errors,
        message: "Erro."
    }

    errors.passwordErrors = passwordValidator(userData.password);
    errors.emailErrors = emailValidator(userData.email);
    response.valid = true && !errors.emailErrors.length || !errors.passwordErrors.length;

    if(!response.valid){
        throw new AppError("Erro de semântica da senha ou email digitado.", 422, errors)
    }

    response.message = "Usuário criado com sucesso!";

    return res.status(201).json({message: response});
}