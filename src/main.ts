import { ExpressServer } from './common/express/ExpressServer'
import { SocketService } from './common/socket/socketService'
import { Server as HttpServer} from 'http'

const port = process.env.PORT
const expressServer = new ExpressServer(port!)
const app: HttpServer = expressServer.getHttpServer()

new SocketService(app)
expressServer.startServer()