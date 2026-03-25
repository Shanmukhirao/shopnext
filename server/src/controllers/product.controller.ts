import { Request, Response } from 'express';
import Product from '../models/product.model';
import { slugify } from '../utils/helpers';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const {
    page = 1,
    limit = 12,
    category,
    search,
    minPrice,
    maxPrice,
    sort = '-createdAt',
    featured,
  } = req.query;

  const filter: Record<string, any> = { isActive: true };

  if (category) filter.category = category;
  if (featured) filter.isFeatured = true;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (search) {
    filter.$text = { $search: search as string };
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort(sort as string)
      .skip(skip)
      .limit(Number(limit)),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    products,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit)),
    },
  });
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  const product = await Product.findOne({
    $or: [{ _id: req.params.id.match(/^[a-f\d]{24}$/i) ? req.params.id : null }, { slug: req.params.id }],
    isActive: true,
  }).populate('category', 'name slug');

  if (!product) {
    res.status(404).json({ success: false, message: 'Product not found' });
    return;
  }
  res.json({ success: true, product });
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const { name } = req.body;
  const slug = slugify(name) + '-' + Date.now();
  const product = await Product.create({ ...req.body, slug });
  res.status(201).json({ success: true, product });
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    res.status(404).json({ success: false, message: 'Product not found' });
    return;
  }
  res.json({ success: true, product });
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!product) {
    res.status(404).json({ success: false, message: 'Product not found' });
    return;
  }
  res.json({ success: true, message: 'Product deleted' });
};

export const getAdminStats = async (_req: Request, res: Response): Promise<void> => {
  const [totalProducts, totalOrders, totalUsers] = await Promise.all([
    Product.countDocuments({ isActive: true }),
    (await import('../models/order.model')).default.countDocuments(),
    (await import('../models/user.model')).default.countDocuments(),
  ]);
  const orderModel = (await import('../models/order.model')).default;
  const revenueResult = await orderModel.aggregate([
    { $match: { paymentStatus: 'paid' } },
    { $group: { _id: null, total: { $sum: '$total' } } },
  ]);
  const totalRevenue = revenueResult[0]?.total || 0;

  res.json({ success: true, stats: { totalProducts, totalOrders, totalUsers, totalRevenue } });
};
