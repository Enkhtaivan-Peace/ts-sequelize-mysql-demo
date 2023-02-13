import { Request, Response } from 'express'
import { createRandomAdmins } from '../../utils/seed'
import { Admin } from './admin.model'

export async function getAdmins(req: Request, res: Response): Promise<Response>  {
    const allDogs: Admin[] = await Admin.findAll()
    return res.status(200).json(allDogs)
}

export async function getAdminById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const dog: Admin | null = await Admin.findByPk(id)
    return res.status(200).json(dog)
}

export async function addAdmin(req: Request, res: Response): Promise<Response>  {
    const dog: Admin = await Admin.create({ ...req.body })
    return res.status(201).json(dog)
}

export async function editAdminById(req: Request, res: Response): Promise<Response>  {
    const { id } = req.params
    await Admin.update({ ...req.body }, { where: { id } })
    const updatedDog: Admin | null = await Admin.findByPk(id)
    return res.status(200).json(updatedDog)
}

export async function deleteAdmin(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const deletedDog: Admin | null = await Admin.findByPk(id)
    await Admin.destroy({ where: { id } })
    return res.status(200).json(deletedDog)
}

export async function getAdminSeeds(req:Request, res: Response):Promise<Response> {
    const userSeeds = createRandomAdmins(10)
    return res.status(200).json(userSeeds)
} 