import connection from '../common/config/connection'
import { Express } from 'express'
import colors from 'colors'
// import { runSeeds } from './seed'
colors.enable()

export const start = async (app:Express, port:number | string): Promise<void> => {
    try {
        await connection.sync()
        // await runSeeds()
        app.listen(port, () => {
            console.log(`Server started on port ${port}`.underline.green)
        })
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}

export function asyncHandler(callback: Function) {
    try {
        callback()
    } catch(e:any) {
        throw new Error(e)
    }
}