export async function pagination(page:any, limit:any, model:any, paginateWhere:any):Promise<any> {
    const convertedWhere = paginateWhere ? { where: { ...paginateWhere } } : ''
    const total = await model.count({ ...convertedWhere })
    const pageCount = Math.ceil(total / limit)
    const start = (page - 1) * limit + 1
    let end = start + limit - 1
    if (end > total) end = total
  
    const pagination = { total, pageCount, start, end, limit, nextPage: 0, prevPage: 0 }
  
    if (page < pageCount) pagination.nextPage = page + 1
    if (page > 1) pagination.prevPage = page - 1
  
    return pagination
}


export async function prepareRequest(queryObj:any = {}, model:any, where?:any): Promise<any> {
    const page = parseInt(queryObj.page) || 1
    const limit = parseInt(queryObj.limit) || 100
    const sort = queryObj.sort
    let select = queryObj.select
    const search = queryObj.search

    if (select) select = select.split(' ');
    ['select', 'sort', 'page', 'limit', 'search'].forEach((el) => delete queryObj[el])
 
    const paginate = await pagination(page, limit, model, where)
    const whereClause = { ...queryObj, ...where }
    const query = { offset: paginate.start - 1, limit, where: { ...whereClause }, attributes:{},order:'',search: {} }

    if (select) query.attributes = select
    if (sort) {
        query.order = sort.split(' ').map((el:any) => [
            el.charAt(0) === '-' ? el.substring(1) : el,
            el.charAt(0) === '-' ? 'DESC' : 'ASC',
        ])
    }

    if (search) query.search = search
    return { query, paginate }
}
