import { Response } from "express"

export const cookieOption = {
    secure: true,
    expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    httpOnly: false
}
export async function endCookieLife() {
    const cookieOption = {
        expires: new Date(Date.now() - 360 * 24 * 60 * 60 * 1000),
        httpOnly: true
    }
    return cookieOption
}

export const cookieGlobals = {
    loginToken : 'login-token'
}

export async function endCookieResponse(res: Response,statusCode:number, message: string) {
    const cookieOption = await endCookieLife()
    return res.status(statusCode).cookie(cookieGlobals.loginToken, null, cookieOption).json(
        { 
            statusCode, 
            message
        })
}