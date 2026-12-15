import express from 'express'

import { protect } from '../middleware/authMiddleware.js'
import { adminOnly } from '../middleware/adminMiddleware.js'

import {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js'

const router = express.Router()

// =========================
// PUBLIC ROUTES
// =========================

router.get('/', getProducts)


// =========================
// ADMIN TEST ROUTE
// =========================

router.get('/admin-test', protect, adminOnly, (req, res) => {
  res.json({
    message: 'Welcome Admin! Admin access is working.',
    user: req.user,
  })
})


// =========================
// PRODUCT BY ID
// =========================

router.get('/:id', getProductById)


// =========================
// PROTECTED PRODUCT ROUTES
// =========================

router.post('/', protect, createProduct)

router.put('/:id', protect, updateProduct)

router.delete('/:id', protect, deleteProduct)


export default router