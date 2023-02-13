import { Request, Response } from 'express'
import { createRandomUsers } from '../../utils/seed'
import { User } from './user.model'

export async function getUsers(req: Request, res: Response): Promise<Response>  {
    const allDogs: User[] = await User.findAll()
    return res.status(200).json(allDogs)
}

export async function getUserById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const dog: User | null = await User.findByPk(id)
    return res.status(200).json(dog)
}

export async function addUser(req: Request, res: Response): Promise<Response>  {
    const dog: User = await User.create({ ...req.body })
    return res.status(201).json(dog)
}

export async function editUserById(req: Request, res: Response): Promise<Response>  {
    const { id } = req.params
    await User.update({ ...req.body }, { where: { id } })
    const updatedDog: User | null = await User.findByPk(id)
    return res.status(200).json(updatedDog)
}

export async function deleteUser(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const deletedDog: User | null = await User.findByPk(id)
    await User.destroy({ where: { id } })
    return res.status(200).json(deletedDog)
}

export async function getUserSeeds(req:Request, res: Response):Promise<Response> {
    const userSeeds = createRandomUsers(100)
    return res.status(200).json(userSeeds)
} 