import express from 'express'
import cookie from './common/cookie/cookie'
import globalCors from './common/cors/cors'
import { error } from './common/error/error'
import file from './common/file/file'
import logger  from './common/logger/morgan'
import request from './common/request/request'
import response from './common/response/response'
import securities from './common/security/security'
import { adminRoutes } from './entities/admin/admin.routes'
import { categoryRoutes } from './entities/category/category.routes'
import { courseRoutes } from './entities/course/course.routes'
import { userRoutes } from './entities/user/user.routes'
import { start } from './utils/core'

const app = express()

//common middlewares
file(app, express)
logger(app)
globalCors(app)
request(app)
response(app)
cookie(app)

//securities
securities(app)

//routes
categoryRoutes(app)
courseRoutes(app)
userRoutes(app)
adminRoutes(app)
//errors
// routes - ийн дараа error middleware - ийг тавьж өгөх хэрэгтэй
error(app)
const port = process.env.PORT
void start(app, port!)