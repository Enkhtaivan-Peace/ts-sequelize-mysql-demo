// @/connection.ts
import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
import { Dog } from '../entities/dog/dog.model'
import { User } from '../entities/user/user.model'
import { Admin } from '../entities/admin/admin.model'

dotenv.config()
const connection = new Sequelize({
    dialect: 'mysql',
    host: process.env.HOST,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    logging: false,
    models: [Dog, User, Admin],
    pool: {
        max: 10,
        min: 0,
        acquire: 60000,
        idle: 10000
    }
})

export default connection