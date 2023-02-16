
export async function saveModel(model:any, newData:any) {
    const data = await model.create(newData)
    if (!data) return { data: null, success: false, statusCode: 500 }
    return { data, success: true, statusCode: 200 }
}
  
export async function updateModel(model:any, where:any, newData:any) {
    const updatedModel = await model.update({ ...newData }, { ...where })
    const { success, existMessage } = await isExist(updatedModel)
    const statusCode = success ? 200 : 500
    if (!success) return { success, message: existMessage, statusCode }
    return { success, statusCode }
}
  
export async function deleteModel(model:any, where:any) {
    const foundModel = await model.findOne({ ...where })
    const { success, existMessage } = await isExist(foundModel)
    const statusCode = success ? 200 : 500
    if (!success) return { success, message: existMessage ,statusCode}
    await foundModel.destroy()
    return { success, statusCode }
}
  
export async function getModel(model:any, where:any, excludeList = []) {
    const foundModel = await model.findOne({ ...where })
    const { success, existMessage } = await isExist(foundModel)
    const statusCode = success ? 200 : 500
    if (!success) return { success, message: existMessage ,statusCode}
    const data =  foundModel.dataValues
    return { data, success, statusCode }
}
  
export async function getModels(model:any, where = {}) {
    const foundModels = await model.findAll(where)
    const { success, existMessage } = await isExist(foundModels)
    const statusCode = success ? 200 : 500
    if (!success) return { success, message: existMessage,statusCode }
    return { data: foundModels, success, statusCode }
}
  
export async function isExist(found:any, message = 'Ийм модел оршин байгаа') {
    if (!found || found.length === 0 || found[0] === 0)
        return { existMessage: 'ийм өгөгдөл олдсонгүй', success: false }
    return { success: true, message }
}