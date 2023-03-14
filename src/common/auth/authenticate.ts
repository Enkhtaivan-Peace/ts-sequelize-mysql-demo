import { Request, Response, NextFunction } from 'express'
import { cookieGlobals, endCookieLife, endCookieResponse } from '../cookie/cookie.utils'
import JWT from './jwt'

function authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization
    let token : null | string = null
    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            statusCode: 401,
            message: 'Системд нэвтэрнэ үү!'
        })
        return
    }
    token =  authHeader.split(' ')[1]
    JWT.verifyToken(token!).then((decoded: Record<string, unknown>) => {
        req.body.authData = decoded
        next()
    }).catch(async () => {
        await endCookieResponse(res, 401,'Токений хугацаа дууссан эсвэл буруу токен дамжуулсан байна!')
    })
}

export default authenticate