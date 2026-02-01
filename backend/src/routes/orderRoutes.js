const express = require('express')
const router = express.Router()

const {
  getOrders,
  createOrder,
  updateOrderStatus,
} = require('../controllers/orderController')

// Get all orders
router.get('/', getOrders)

// Create a new order
router.post('/', createOrder)

// Update order status
router.patch('/:id/status', updateOrderStatus)

module.exports = router
