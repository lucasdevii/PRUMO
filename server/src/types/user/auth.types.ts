export interface AuthData{
    email: string,
    password: string
}

export interface ErrorsCatch{
    emailErrors: string[],
    passwordErrors: string[]
}

export interface AuthResponseHttp{
    valid: boolean,
    errors: ErrorsCatch,
    message: string
}