import { Router, Express } from 'express'
import authenticate from '../../common/auth/authenticate'
import { addAdmin, getAdmins,getAdminById,editAdminById,deleteAdmin, getAdminSeeds, adminLogin } from './admin.controller'
const router = Router()

router.route('/').post(addAdmin)
router.route('/').get(authenticate, getAdmins)
router.route('/:id').get(authenticate, getAdminById)
router.route('/:id').put(authenticate,editAdminById)
router.route('/:id').delete(authenticate,deleteAdmin)
router.route('/login').post(adminLogin)

export function adminRoutes(app: Express){
    app.get('/api/v1/admins/seeds', getAdminSeeds)
    app.use('/api/v1/admins', router)
}