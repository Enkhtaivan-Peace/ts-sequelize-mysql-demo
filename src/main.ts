import express from 'express'
import { adminRoutes } from './entities/admin/admin.routes'
import { categoryRoutes } from './entities/category/category.routes'
import { courseRoutes } from './entities/course/course.routes'
import { userRoutes } from './entities/user/user.routes'
import { start } from './utils/core'

const app = express()
const port = process.env.PORT || 8001

categoryRoutes(app)
courseRoutes(app)
userRoutes(app)
adminRoutes(app)
void start(app, port)