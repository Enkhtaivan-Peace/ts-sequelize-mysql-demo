import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()
class JwtUtils {
    static readonly SECRET_KEY = process.env.ACCESS_TOKEN_SECRET!

    static createToken(payload: Record<string, unknown>): string {
        try{
            const token = jwt.sign(payload, this.SECRET_KEY, {  expiresIn: '1h' })
            return token
        }catch(e:any) {
            throw new Error(e)
        }
    }

    static verifyToken(token: string) : Promise<Record<string, unknown>> {
        return new Promise((resolve, reject) => {
            jwt.verify(token, this.SECRET_KEY, (err, decoded) => {
                if(err) {
                    reject(err)
                } else {
                    resolve(decoded as Record<string, unknown>)
                }
            })
        })
    }
}
export default JwtUtils