import morgan from "morgan";
import { Express, NextFunction } from "express";
import fs from 'fs'
import path from "path";
let accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })

export  function showLogger(req: any, res: any, next: NextFunction) {
    console.log( `${req.method} ${req.protocol}:${req.host}${req.originalUrl} `.green )
    next()
}

export default function logger(app: Express) {
    app.use(showLogger)
    app.use(morgan('combined', { stream: accessLogStream })) 
}

