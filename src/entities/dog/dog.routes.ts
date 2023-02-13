import { Router, Express, Response, Request } from 'express'
import { getDogs, getDogById, addDog, deleteDog, editDogById } from './dog.controller'
const router = Router()

router.route('/').post(addDog)
router.route('/').get(getDogs)
router.route('/:id').get(getDogById)
router.route('/:id').put(editDogById)
router.route('/:id').delete(deleteDog)

export function dogRoutes(app: Express){
    app.get('/', (req: Request, res: Response): Response => {
        return res.json({ message: 'Sequelize Example 🤟' })
    })
    app.use('/api/v1/dogs', router)
}