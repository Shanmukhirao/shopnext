import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/user.model';
import { generateOTP, getOTPExpiry } from '../utils/helpers';
import { sendSMS } from '../utils/sms';

const signToken = (id: string): string => {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  } as jwt.SignOptions);
};

export const sendOTP = async (req: Request, res: Response): Promise<void> => {
  const { phone, name } = req.body;

  if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
    res.status(400).json({ success: false, message: 'Enter a valid 10-digit mobile number' });
    return;
  }

  let user = await User.findOne({ phone });

  if (!user) {
    // New user — create with name if provided
    user = await User.create({ phone, name: name?.trim() || undefined });
  } else if (name?.trim() && !user.name) {
    // Existing user without a name — save it now
    user.name = name.trim();
  }

  const otp = generateOTP();
  const otpExpiry = getOTPExpiry();

  user.otp = otp;
  user.otpExpiry = otpExpiry;
  await user.save();

  try {
    await sendSMS(phone, otp);
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
    return;
  }

  res.json({ success: true, message: 'OTP sent successfully to your mobile number' });
};

export const verifyOTP = async (req: Request, res: Response): Promise<void> => {
  const { phone, otp, name } = req.body;

  if (!phone || !otp) {
    res.status(400).json({ success: false, message: 'Phone and OTP are required' });
    return;
  }

  const user = await User.findOne({ phone });
  if (!user) {
    res.status(404).json({ success: false, message: 'User not found. Please sign up first.' });
    return;
  }

  if (!user.otp || !user.otpExpiry) {
    res.status(400).json({ success: false, message: 'OTP not requested. Please request a new OTP.' });
    return;
  }

  if (new Date() > user.otpExpiry) {
    res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    return;
  }

  if (user.otp !== otp) {
    res.status(400).json({ success: false, message: 'Invalid OTP. Please try again.' });
    return;
  }

  // Clear OTP, mark verified, save name if not already set
  user.otp = undefined;
  user.otpExpiry = undefined;
  user.isVerified = true;
  if (name?.trim() && !user.name) {
    user.name = name.trim();
  }
  await user.save();

  const token = signToken(user._id.toString());

  res.json({
    success: true,
    message: 'Login successful',
    token,
    user: {
      _id: user._id,
      phone: user.phone,
      name: user.name,
      role: user.role,
    },
  });
};

export const getMe = async (req: Request & { user?: any }, res: Response): Promise<void> => {
  res.json({ success: true, user: req.user });
};
