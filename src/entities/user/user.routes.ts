import { Router, Express, Response, Request } from 'express'
import { addUser, getUsers,getUserById,editUserById,deleteUser, getUserSeeds } from './user.controller'
const router = Router()

router.route('/').post(addUser)
router.route('/').get(getUsers)
router.route('/:id').get(getUserById)
router.route('/:id').put(editUserById)
router.route('/:id').delete(deleteUser)

export function userRoutes(app: Express){
    app.get('/api/v1/users/seeds', getUserSeeds)
    app.use('/api/v1/users', router)
}