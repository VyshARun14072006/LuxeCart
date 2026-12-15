import express from 'express'
import cors from 'cors'

import productRoutes from './routes/productRoutes.js'
import authRoutes from './routes/authRoutes.js'
import { protect } from './middleware/authMiddleware.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'LuxeCart API is running',
  })
})

app.use('/api/products', productRoutes)
app.use('/api/auth', authRoutes)

app.get('/api/auth/protected', protect, (req, res) => {
  res.status(200).json({
    message: 'You accessed a protected route',
    user: req.user,
  })
})

export default app