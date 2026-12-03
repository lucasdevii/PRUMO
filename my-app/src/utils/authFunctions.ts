export const emailValidator = (email: string) : boolean => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        throw false;
    }

    return true;
}
