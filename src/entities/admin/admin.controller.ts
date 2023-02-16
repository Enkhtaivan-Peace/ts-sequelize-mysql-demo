import { Request, Response } from 'express'
import { comparePassword } from '../../common/auth/bcrypt'
import JwtUtils from '../../common/auth/jwt'
import { cookieOption } from '../../common/cookie/cookie.utils'
import { getModel } from '../../utils/crud'
import { createRandomAdmins } from '../../utils/seed'
import { Admin } from './admin.model'

export async function getAdmins(req: Request, res: Response): Promise<Response>  {
    const adminList: Admin[] = await Admin.findAll()
    return res.status(200).json(adminList)
}

export async function getAdminById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const admin: Admin | null = await Admin.findByPk(id)
    return res.status(200).json(admin)
}

export async function addAdmin(req: Request, res: Response): Promise<Response>  {
    const { body } = req
    const newAdmin: Admin = await Admin.create({ ...body })
    return res.status(201).json(newAdmin)
}

export async function editAdminById(req: Request, res: Response): Promise<Response>  {
    const { id } = req.params
    await Admin.update({ ...req.body }, { where: { id } })
    const updatedAdmin: Admin | null = await Admin.findByPk(id)
    return res.status(200).json(updatedAdmin)
}

export async function deleteAdmin(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const deletedAdmin: Admin | null = await Admin.findByPk(id)
    await Admin.destroy({ where: { id } })
    return res.status(200).json(deletedAdmin)
}

export async function getAdminSeeds(req:Request, res: Response):Promise<Response> {
    const userSeeds = createRandomAdmins(10)
    return res.status(200).json(userSeeds)
}

export async function adminLogin(req:Request, res: Response):Promise<Response> {
    const { email, password } = req.body
    if (!email || !password) throw new Error('Имэйл эсвэл нууц үг илгээгээгүй байна')
    const where = { where: { email: email } }
    const admin = await getModel(Admin, where)
    if (!admin.success) throw new Error(admin.message)

    const isValidPassword = await comparePassword(password, admin.data.password)
    const token = isValidPassword ? JwtUtils.createToken({ email }) : null
    
    const responseData = {
        success: isValidPassword ? true : false,
        statusCode: isValidPassword ? 200 : 400,
        message: isValidPassword ? 'Системд нэвтэрлээ' : 'Нууц үгээ зөв оруулна уу',
        token
    }
    return res.status(200).cookie('login-token', token, cookieOption).json(responseData)
}