export interface AuthData{
    email: string,
    password: string
}

export interface ErrorsAuthCatch{
    emailErrors: string[],
    passwordErrors: string[]
}