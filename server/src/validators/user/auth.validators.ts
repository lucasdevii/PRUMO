import type { AuthData, AuthResponseHttp, ErrorsCatch } from "../../types/user/auth.types.ts";

export function emailValidator(email: string): string[] {
    const errors: string[] = [];

    if (typeof email !== "string") {
        return ["Email must be a string."];
    }

    if (email.trim().length === 0) {
        errors.push("Email cannot be empty.");
    }

    if (email.length > 128) {
        errors.push("Email must contain at most 128 characters.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        errors.push("Invalid email format.");
    }

    return errors;
}

export function passwordValidator(password: string): string[]{
    const errors: string[] = [];

    if (typeof password !== "string") {
        return ["Password must be a string."];
    }

    if (password.length < 7) {
        errors.push("Password must contain at least 7 characters.");
    }

    if (password.length > 32) {
        errors.push("Password must contain at most 32 characters.");
    }

    if (password.trim().length === 0) {
        errors.push("Password cannot be empty.");
    }

    return errors;
}
