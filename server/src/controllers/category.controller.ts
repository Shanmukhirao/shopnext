import { Request, Response } from 'express';
import Category from '../models/category.model';
import { slugify } from '../utils/helpers';

export const getCategories = async (_req: Request, res: Response): Promise<void> => {
  const categories = await Category.find({ isActive: true }).sort('name');
  res.json({ success: true, categories });
};

export const getCategoryBySlug = async (req: Request, res: Response): Promise<void> => {
  const category = await Category.findOne({ slug: req.params.slug, isActive: true });
  if (!category) {
    res.status(404).json({ success: false, message: 'Category not found' });
    return;
  }
  res.json({ success: true, category });
};

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  const { name } = req.body;
  const slug = slugify(name);
  const category = await Category.create({ ...req.body, slug });
  res.status(201).json({ success: true, category });
};

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) {
    res.status(404).json({ success: false, message: 'Category not found' });
    return;
  }
  res.json({ success: true, category });
};
