import type { Request, Response } from "express";
import type { AuthData, ErrorsAuthCatch } from "../types/user/auth.types.ts";
import { emailValidator, passwordValidator } from "../validators/user/auth.validators.ts";
import { AppError } from "../errors/app.error.ts";
import { createJwt } from "../utils/jwt.ts";

function validateAuthData(req: Request): AuthData {
    const userData: AuthData = {
        email: req.body.email,
        password: req.body.password
    };

    const errors: ErrorsAuthCatch = {
        passwordErrors: [],
        emailErrors: []
    };

    errors.passwordErrors = passwordValidator(userData.password);
    errors.emailErrors = emailValidator(userData.email);

    if (errors.emailErrors.length > 0 || errors.passwordErrors.length > 0) {
        throw new AppError("Email ou senha inválidos.", 422, errors);
    }

    return {
        email: userData.email.trim().toLowerCase(),
        password: userData.password
    };
}

function createAuthResponse(email: string, message: string) {
    return {
        message,
        token: createJwt({ sub: email }),
        user: { email }
    };
}

export const login = (req: Request, res: Response) => {
    const userData = validateAuthData(req);

    return res.status(200).json(
        createAuthResponse(userData.email, "Login realizado com sucesso!")
    );
};

export const register = (req: Request, res: Response) => {
    const userData = validateAuthData(req);

    return res.status(201).json(
        createAuthResponse(userData.email, "Usuário criado com sucesso!")
    );
}