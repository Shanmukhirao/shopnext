import { Request, Response } from 'express';
import Order from '../models/order.model';
import { AuthRequest } from '../middleware/auth.middleware';

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  const { items, shippingAddress, subtotal, deliveryCharge, total, paymentMethod = 'COD' } = req.body;

  if (!items || items.length === 0) {
    res.status(400).json({ success: false, message: 'No items in order' });
    return;
  }

  const order = await Order.create({
    user: req.user!._id,
    items,
    shippingAddress,
    subtotal,
    deliveryCharge,
    total,
    paymentMethod,
    paymentStatus: paymentMethod === 'COD' ? 'pending' : 'paid',
    status: 'confirmed',
  });

  res.status(201).json({ success: true, order });
};

export const getMyOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  const orders = await Order.find({ user: req.user!._id })
    .populate('items.product', 'name images')
    .sort('-createdAt');
  res.json({ success: true, orders });
};

export const getAllOrders = async (_req: Request, res: Response): Promise<void> => {
  const orders = await Order.find()
    .populate('user', 'name phone')
    .populate('items.product', 'name images')
    .sort('-createdAt')
    .limit(50);
  res.json({ success: true, orders });
};

export const updateOrderStatus = async (req: Request, res: Response): Promise<void> => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) {
    res.status(404).json({ success: false, message: 'Order not found' });
    return;
  }
  res.json({ success: true, order });
};
