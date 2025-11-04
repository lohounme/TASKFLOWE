import nodemailer from 'nodemailer'

// Store OTP codes in memory (in production, use Redis or a database)
const otpStore = new Map<string, { code: string; expiresAt: number }>()

// Cleanup expired OTPs every 5 minutes
setInterval(() => {
  const now = Date.now()
  for (const [key, value] of otpStore.entries()) {
    if (value.expiresAt < now) {
      otpStore.delete(key)
    }
  }
}, 5 * 60 * 1000)

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function sendOTPEmail(email: string): Promise<string> {
  const otp = generateOTP()
  const expiresAt = Date.now() + 10 * 60 * 1000 // 10 minutes

  otpStore.set(email, { code: otp, expiresAt })

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: email,
    subject: 'Code de vérification TASKFLOW',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Code de vérification à deux facteurs</h2>
        <p>Votre code de vérification est :</p>
        <div style="background-color: #f4f4f4; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
          ${otp}
        </div>
        <p>Ce code est valide pendant 10 minutes.</p>
        <p>Si vous n'avez pas demandé ce code, ignorez cet email.</p>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    return otp
  } catch (error) {
    console.error('Error sending email:', error)
    // In development, return the OTP anyway
    if (process.env.NODE_ENV === 'development') {
      console.log(`[DEV] OTP for ${email}: ${otp}`)
      return otp
    }
    throw new Error('Failed to send email')
  }
}

export function verifyOTP(email: string, code: string): boolean {
  const stored = otpStore.get(email)
  if (!stored) {
    return false
  }
  if (stored.expiresAt < Date.now()) {
    otpStore.delete(email)
    return false
  }
  if (stored.code !== code) {
    return false
  }
  // Delete OTP after successful verification
  otpStore.delete(email)
  return true
}
