import { Request, Response } from 'express'
import { Dog } from './dog.model'

export async function getDogs(req: Request, res: Response): Promise<Response>  {
    const allDogs: Dog[] = await Dog.findAll()
    return res.status(200).json(allDogs)
}

export async function getDogById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const dog: Dog | null = await Dog.findByPk(id)
    return res.status(200).json(dog)
}

export async function addDog(req: Request, res: Response): Promise<Response>  {
    const dog: Dog = await Dog.create({ ...req.body })
    return res.status(201).json(dog)
}

export async function editDogById(req: Request, res: Response): Promise<Response>  {
    const { id } = req.params
    await Dog.update({ ...req.body }, { where: { id } })
    const updatedDog: Dog | null = await Dog.findByPk(id)
    return res.status(200).json(updatedDog)
}

export async function deleteDog(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const deletedDog: Dog | null = await Dog.findByPk(id)
    await Dog.destroy({ where: { id } })
    return res.status(200).json(deletedDog)
}