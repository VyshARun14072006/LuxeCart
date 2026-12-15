import Order from '../models/Order.js'

export const createOrder = async (req, res) => {
  try {
    const {
      items,
      totalAmount,
      shippingAddress,
    } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: 'Order must contain at least one item',
      })
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount,
      shippingAddress,
    })

    res.status(201).json({
      message: 'Order created successfully',
      order,
    })
  } catch (error) {
    res.status(400).json({
      message: 'Failed to create order',
      error: error.message,
    })
  }
}

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    })
      .populate('items.product')
      .sort({ createdAt: -1 })

    res.status(200).json(orders)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch orders',
      error: error.message,
    })
  }
}

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate('items.product')

    if (!order) {
      return res.status(404).json({
        message: 'Order not found',
      })
    }

    res.status(200).json(order)
  } catch (error) {
    res.status(400).json({
      message: 'Failed to fetch order',
      error: error.message,
    })
  }
}
