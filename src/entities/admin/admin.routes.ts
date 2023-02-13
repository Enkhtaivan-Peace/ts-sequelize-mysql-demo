import { Router, Express, Response, Request } from 'express'
import { addAdmin, getAdmins,getAdminById,editAdminById,deleteAdmin, getAdminSeeds } from './admin.controller'
const router = Router()

router.route('/').post(addAdmin)
router.route('/').get(getAdmins)
router.route('/:id').get(getAdminById)
router.route('/:id').put(editAdminById)
router.route('/:id').delete(deleteAdmin)

export function adminRoutes(app: Express){
    app.get('/api/v1/admins/seeds', getAdminSeeds)
    app.use('/api/v1/admins', router)
}