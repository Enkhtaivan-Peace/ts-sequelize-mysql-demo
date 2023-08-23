import express, { Express } from 'express'
import { start } from './core'
import { cache } from '../cache/redis'
import file from '../file/file'
import logger from '../logger/morgan'
import globalCors from '../cors/cors'
import request from '../request/request'
import response from '../response/response'
import cookie from '../cookie/cookie'
import securities from '../security/security'
import { categoryRoutes } from '../../entities/category/category.routes'
import { courseRoutes } from '../../entities/course/course.routes'
import { userRoutes } from '../../entities/user/user.routes'
import { adminRoutes } from '../../entities/admin/admin.routes'
import { error } from '../error/error'
import cors from 'cors'

export class ExpressServer {
    private app: Express
    private port: number | string

    constructor(port: number | string) {
        this.app = express()
        this.port = port
        this.middlewares()
        this.allApis()
        this.errorHandlers()
    }

    public startServer(): void {
        void start(this.app, this.port)
    }

    public middlewares() {
        cache()
        file(this.app, express)
        logger(this.app)
        globalCors(this.app)
        request(this.app)
        // response(this.app)
        cookie(this.app)
        securities(this.app)
    }

    public allApis() {
        categoryRoutes(this.app)
        courseRoutes(this.app)
        userRoutes(this.app)
        adminRoutes(this.app)
    }

    public errorHandlers() {
        //errors
        // apis - ийн дараа error middleware - ийг тавьж өгөх хэрэгтэй
        error(this.app)
    }
}