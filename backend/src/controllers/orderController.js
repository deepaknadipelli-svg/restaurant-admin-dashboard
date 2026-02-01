const Order = require('../models/Order')

// GET all orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.menuItem')
      .sort({ createdAt: -1 })

    res.status(200).json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// CREATE a new order
const createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body)
    res.status(201).json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// UPDATE order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    res.status(200).json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getOrders,
  createOrder,
  updateOrderStatus,
}
