import { Request, Response } from 'express'
import { createRandomUsers } from '../../utils/seed'
import asyncHandler from 'express-async-handler'
import { User } from './user.model'
import { getModel } from '../../utils/crud'
import { comparePassword } from '../../common/auth/bcrypt'
import JwtUtils from '../../common/auth/jwt'
import { cookieOption, endUserCookieResponse } from '../../common/cookie/cookie.utils'

export const getUsers = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const allDogs: User[] = await User.findAll()
    return res.status(200).json(allDogs)
})

export const getUserById =  asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const dog: User | null = await User.findByPk(id)
    return res.status(200).json(dog)
})

export const addUser = asyncHandler(async (req: Request, res: Response): Promise<any> =>  {
    const dog: User = await User.create({ ...req.body })
    return res.status(201).json(dog)
})

export const editUserById = asyncHandler(async (req: Request, res: Response): Promise<any> =>  {
    const { id } = req.params
    await User.update({ ...req.body }, { where: { id } })
    const updatedDog: User | null = await User.findByPk(id)
    return res.status(200).json(updatedDog)
})

export const deleteUser =  asyncHandler(async(req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const deletedDog: User | null = await User.findByPk(id)
    await User.destroy({ where: { id } })
    return res.status(200).json(deletedDog)
})

export const getUserSeeds = asyncHandler(async(req:Request, res: Response):Promise<any> => {
    const userSeeds = createRandomUsers(100)
    return res.status(200).json(userSeeds)
})

export const loginUser = asyncHandler(async (req:Request, res: Response) :Promise<any> => {
    const { email, password } = req.body
    if (!email || !password) throw new Error('Имэйл эсвэл нууц үг илгээгээгүй байна')
    const where = { where: { email: email } }
    const user = await getModel(User, where)
    if (!user.success) throw new Error(user.message)
    const isValidPassword = await comparePassword(password, user.data.password)
    const token = isValidPassword ? JwtUtils.createToken({ email }) : null
    const responseData = {
        success: isValidPassword ? true : false,
        statusCode: isValidPassword ? 200 : 400,
        message: isValidPassword ? 'Хэрэглэгч системд нэвтэрлээ' : 'Нууц үгээ зөв оруулна уу',
        token
    }
    return res.status(200).cookie('user-login-token',token, cookieOption).json(responseData)
})

export const logoutUser = asyncHandler(async (req:Request, res: Response): Promise<any> => {
    await endUserCookieResponse(res, 200, 'Хэрэглэгч системээс гарлаа!')
})