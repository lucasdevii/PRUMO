import { createHmac } from "node:crypto";
import { AppError } from "../errors/app.error.ts";

export function createJwt(payload: Record<string, unknown>, expiresInSeconds = 3600): string {
    const secret = process.env.JWT_SECRET;

    if (!secret || secret.length < 32) {
        throw new AppError("JWT_SECRET deve conter pelo menos 32 caracteres.", 500);
    }

    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
    const body = Buffer.from(JSON.stringify({
        ...payload,
        iat: now,
        exp: now + expiresInSeconds
    })).toString("base64url");
    const unsignedToken = `${header}.${body}`;
    const signature = createHmac("sha256", secret)
        .update(unsignedToken)
        .digest("base64url");

    return `${unsignedToken}.${signature}`;
}
