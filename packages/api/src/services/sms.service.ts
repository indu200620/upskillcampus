// Stub for SMS service via Twilio/MSG91

export async function sendSMSOTP(phone: string, otp: string) {
  console.log(`[SMS Stub] Sending OTP ${otp} to ${phone}`);
  // If TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN exist:
  // const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  // await client.messages.create({ ... })
  return true;
}
