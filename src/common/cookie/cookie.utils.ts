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