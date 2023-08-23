import { NextFunction ,Express,Response } from 'express'

function responseHandler(req:any, res:  Response, next:NextFunction) {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000') // Replace with your frontend's origin
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    if(req.method === 'OPTIONS') {
        return res.status(200).end()
    }
    next()
}


export default function response(app: Express) {
    app.use(responseHandler)
}