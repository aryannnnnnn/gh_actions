import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from "express";
import { healthRouter } from './routes/health.js'

export function createApp() {
  const app = express()
  var isDevMode = process.env.NODE_ENV !== 'production'

  app.use(cors())
  app.use(express.json())
    app.use((req: Request, _res: Response, next: NextFunction) => {
    if (isDevMode) console.log(`${req.method} ${req.path}`)
    next()
  })
  app.use('/api', healthRouter)

  return app
}
