import express from 'express'
import { adminRoutes } from './entities/admin/admin.routes'
const app = express()
const port = process.env.PORT || 8001
import { dogRoutes } from './entities/dog/dog.routes'
import { userRoutes } from './entities/user/user.routes'
import { start } from './utils/core'
import { runSeeds } from './utils/seed'

dogRoutes(app)
userRoutes(app)
adminRoutes(app)
// runSeeds()
void start(app, port)