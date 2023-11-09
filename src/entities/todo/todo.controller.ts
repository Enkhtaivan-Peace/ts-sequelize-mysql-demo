import { Request, Response } from 'express'
import { prepareRequest } from '../../common/request/request.utils'
import { deleteModel, getModel, getModels, saveModel, updateModel } from '../../utils/crud'
import { createRandomTodos } from '../../utils/seed'
import { slugger } from '../../utils/string'
import { Todo } from './todo.model'

export async function getTodos(req: Request, res: Response): Promise<Response> {
    const queryOBJ = { ...req.query }
    const { query, paginate } = await prepareRequest(queryOBJ, Todo)
    const { data, success, statusCode, message } = await getModels(Todo, query)
    const responseData = {
        success,
        message,
        // statusCode,
        data,
        paginate
    }
    return res.status(statusCode).json(responseData)
}

export async function getTodoById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const where = { where: { id } }
    const { data, success, statusCode } = await getModel(Todo, where)
    const message = success ? 'Todo дэлгэрэнгүй' : 'Todo дэлгэрэнгүйг авахад алдаа гарлаа!'
    const responseData = { success, message, data }
    return res.status(statusCode).json(responseData)
}

export async function addTodo(req: Request, res: Response): Promise<Response> {
    const newTodo = req.body
    const { data, success, statusCode } = await saveModel(Todo, newTodo)
    const message = success ? 'Todo амжилттай нэмлээ!' : 'Todo нэмэх үйлдэл амжилтгүй!'
    const responseData = {
        data,
        message,
        success,
        statusCode,
    }
    return res.status(statusCode).json(responseData)
}

export async function editTodoById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const where = { where: { id } }
    const slug = slugger(req.body.name)
    const editedTodo = { ...req.body, slug }
    const { success, statusCode } = await updateModel(Todo, where, editedTodo)
    const message = success ? 'Todo засагдлаа!' : 'Todo засахад алдаа гарлаа!'
    const responseData = { success, message }
    return res.status(statusCode).json(responseData)
}

export async function deleteTodo(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const where = { where: { id } }
    const { success, statusCode } = await deleteModel(Todo, where)
    const message = success ? 'Todo устгагдлаа!' : 'Todo устгахад алдаа гарлаа!'
    const responseData = {
        success,
        statusCode,
        message
    }
    return res.status(200).json(responseData)
}

export async function getTodoSeeds(req: Request, res: Response): Promise<Response> {
    const todoSeeds = createRandomTodos(100)
    return res.status(200).json(todoSeeds)
}