import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { checkoutSchema } from '../validators/schemas.js';
import AppError from '../utils/AppError.js';

const router = express.Router();

router.post('/', protect, async (req, res, next) => {
  try {
    const data = checkoutSchema.parse(req.body);
    const ids = data.items.map((item) => item.product);
    const products = await Product.find({ _id: { $in: ids } });

    if (products.length !== ids.length) {
      throw new AppError('A product is no longer available', 400);
    }

    let subtotal = 0;
    const items = data.items.map((input) => {
      const product = products.find((p) => String(p._id) === input.product);
      if (!product || product.stock < input.quantity) {
        throw new AppError(`${product?.name || 'Product'} has insufficient stock`, 400);
      }
      const price = product.discountPrice > 0 ? product.discountPrice : product.price;
      subtotal += price * input.quantity;
      return { product: product._id, name: product.name, image: product.image, price, quantity: input.quantity };
    });

    const decremented = [];
    for (const item of items) {
      const result = await Product.updateOne(
        { _id: item.product, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } }
      );

      if (result.modifiedCount !== 1) {
        for (const restored of decremented) {
          await Product.updateOne({ _id: restored.product }, { $inc: { stock: restored.quantity } });
        }
        throw new AppError('Stock changed while placing the order. Please review your bag.', 409);
      }
      decremented.push(item);
    }

    const shippingCharge = subtotal >= 999 ? 0 : 99;
    const order = await Order.create({
      user: req.user._id,
      items,
      shippingAddress: data.shippingAddress,
      subtotal,
      shippingCharge,
      total: subtotal + shippingCharge,
      paymentMethod: 'COD'
    });

    res.status(201).json({ order });
  } catch (error) {
    next(error);
  }
});

router.get('/my-orders', protect, async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 10;
    const [orders, total] = await Promise.all([
      Order.find({ user: req.user._id }).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Order.countDocuments({ user: req.user._id })
    ]);
    res.json({ orders, page, pages: Math.ceil(total / limit), total });
  } catch (error) { next(error) }
});

router.get('/admin/orders', protect, adminOnly, async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 20;
    const [orders, total] = await Promise.all([
      Order.find().populate('user', 'name email').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Order.countDocuments()
    ]);
    res.json({ orders, page, pages: Math.ceil(total / limit), total });
  } catch (error) { next(error) }
});

router.patch('/admin/orders/:id/status', protect, adminOnly, async (req, res, next) => {
  try {
    const nextStatus = req.body.orderStatus;
    const allowed = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
    if (!allowed.includes(nextStatus)) throw new AppError('Invalid order status', 400);

    const order = await Order.findById(req.params.id);
    if (!order) throw new AppError('Order not found', 404);

    const transitions = {
      Pending: ['Confirmed', 'Cancelled'],
      Confirmed: ['Shipped', 'Cancelled'],
      Shipped: ['Delivered'],
      Delivered: [],
      Cancelled: []
    };

    if (!transitions[order.orderStatus]?.includes(nextStatus)) {
      throw new AppError(`Order cannot move from ${order.orderStatus} to ${nextStatus}`, 400);
    }

    if (nextStatus === 'Cancelled' && order.orderStatus !== 'Cancelled') {
      for (const item of order.items) {
        await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } });
      }
    }

    order.orderStatus = nextStatus;
    await order.save();
    res.json({ order });
  } catch (error) { next(error) }
});

router.get('/admin/dashboard', protect, adminOnly, async (req, res, next) => {
  try {
    const [products, orders, customers, revenue] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Order.aggregate([{ $match: { orderStatus: { $ne: 'Cancelled' } } }, { $group: { _id: null, total: { $sum: '$total' } } }])
    ]);
    res.json({ stats: { products, orders, customers, revenue: revenue[0]?.total || 0 } });
  } catch (error) { next(error) }
});

router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) throw new AppError('Order not found', 404);
    if (req.user.role !== 'admin' && String(order.user) !== String(req.user._id)) {
      throw new AppError('Not authorized to view this order', 403);
    }
    res.json({ order });
  } catch (error) { next(error) }
});

router.patch('/:id/cancel', protect, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) throw new AppError('Order not found', 404);
    if (String(order.user) !== String(req.user._id)) throw new AppError('Not authorized to cancel this order', 403);
    if (!['Pending', 'Confirmed'].includes(order.orderStatus)) {
      throw new AppError(`A ${order.orderStatus.toLowerCase()} order cannot be cancelled`, 400);
    }

    for (const item of order.items) {
      await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } });
    }
    order.orderStatus = 'Cancelled';
    await order.save();
    res.json({ order });
  } catch (error) { next(error) }
});

export default router;
