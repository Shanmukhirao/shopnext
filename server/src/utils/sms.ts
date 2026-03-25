import twilio from 'twilio';

const getSMSClient = () => {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !token || sid.startsWith('ACxxxx')) return null;
  return twilio(sid, token);
};

export const sendSMS = async (to: string, otp: string): Promise<void> => {
  const adminPhone = process.env.ADMIN_PHONE || '9999999999';

  // Admin phone — OTP only goes to terminal, never via SMS
  if (to === adminPhone) {
    console.log('\n──────────────────────────────────────');
    console.log(`🔑 [ADMIN OTP]  Phone: ${to}  →  OTP: ${otp}`);
    console.log('──────────────────────────────────────\n');
    return;
  }

  const client = getSMSClient();

  // Twilio not configured — fallback to terminal log (dev only)
  if (!client) {
    console.warn(`[SMS NOT CONFIGURED] OTP for ${to}: ${otp}`);
    return;
  }

  try {
    await client.messages.create({
      body: `Your ShopNest OTP is: ${otp}. Valid for 10 minutes. Do not share this with anyone.`,
      from: process.env.TWILIO_PHONE_NUMBER as string,
      to: `+91${to}`,
    });
    console.log(`[SMS] OTP sent to +91${to}`);
  } catch (err: any) {
    // Surface a friendly error for trial account number not verified
    if (err.code === 21608) {
      throw new Error(
        'This number is not verified on the Twilio trial account. ' +
        'Please verify it at console.twilio.com → Verified Caller IDs.'
      );
    }
    throw new Error(`SMS delivery failed: ${err.message}`);
  }
};
