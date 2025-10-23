import axios from "axios";

interface isFetchErrorType {
    error?: string
}

// Error handling
export function isFetchError (obj: isFetchErrorType) {
    const check = !!obj?.error
    return check
}
export function getErrorMsg (obj: isFetchErrorType) {
    const getMessage = obj?.error
    return getMessage
}

export async function fetchLoginApi(email: string, password: string) {
    try {
        const send_request = await axios.post('urlnanti', {email, password})
        return send_request.data
    } catch (err) {
        return {error: err}
    }
}