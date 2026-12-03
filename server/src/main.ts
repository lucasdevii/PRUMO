import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

const app = express()

// Middlewares
app.use(cors())
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rotas
app.get('/', (req, res) => {
  res.json({
    message: 'API funcionando!',
  })
})

export default app