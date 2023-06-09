import { ExpressServer } from './common/express/ExpressServer'

const port = process.env.PORT
const expressServer = new ExpressServer(port!)
expressServer.startServer()