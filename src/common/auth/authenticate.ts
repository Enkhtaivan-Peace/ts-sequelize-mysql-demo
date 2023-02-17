import { Request, Response, NextFunction } from 'express'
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
    }).catch(() => res.status(401).send('Зөв токен дамжуулна уу!'))
}

export default authenticate