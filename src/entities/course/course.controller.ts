import { Request, Response } from 'express'
import { createRandomCourses } from '../../utils/seed'
import { Course } from './course.model'

export async function getCourses(req: Request, res: Response): Promise<Response>  {
    const allDogs: Course[] = await Course.findAll()
    return res.status(200).json(allDogs)
}

export async function getCourseById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const dog: Course | null = await Course.findByPk(id)
    return res.status(200).json(dog)
}

export async function addCourse(req: Request, res: Response): Promise<Response>  {
    const dog: Course = await Course.create({ ...req.body })
    return res.status(201).json(dog)
}

export async function editCourseById(req: Request, res: Response): Promise<Response>  {
    const { id } = req.params
    await Course.update({ ...req.body }, { where: { id } })
    const updatedDog: Course | null = await Course.findByPk(id)
    return res.status(200).json(updatedDog)
}

export async function deleteCourse(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const deletedDog: Course | null = await Course.findByPk(id)
    await Course.destroy({ where: { id } })
    return res.status(200).json(deletedDog)
}

export async function getCourseSeeds(req:Request, res: Response):Promise<Response> {
    const courseSeeds = createRandomCourses(100)
    return res.status(200).json(courseSeeds)
}