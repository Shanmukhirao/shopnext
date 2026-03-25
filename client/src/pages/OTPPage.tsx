import { useState, useRef, useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { authService } from '@/services'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export default function OTPPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const phone: string = location.state?.phone || ''
  const name: string = location.state?.name || ''
  const isNewUser: boolean = location.state?.isNewUser || false

  const { setAuth } = useAuthStore()
  const toast = useToast()

  const [otp, setOtp] = useState<string[]>(Array(6).fill(''))
  const [countdown, setCountdown] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (!phone) navigate('/login')
  }, [phone, navigate])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (countdown <= 0) return
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  const resendMutation = useMutation({
    mutationFn: () => authService.sendOTP(phone, name || undefined),
    onSuccess: () => {
      setCountdown(60)
      setOtp(Array(6).fill(''))
      inputRefs.current[0]?.focus()
      toast.success('OTP Resent!', `A new code was sent to +91 ${phone}`)
    },
    onError: (err: any) => {
      toast.error('Resend failed', err.response?.data?.message || 'Please try again')
    },
  })

  const verifyMutation = useMutation({
    mutationFn: (otpValue: string) => authService.verifyOTP(phone, otpValue, name || undefined),
    onSuccess: (res) => {
      const { token, user } = res.data
      setAuth(user, token)
      toast.success('Welcome!', `You're now logged in${user.name ? ` as ${user.name}` : ''}`)
      navigate('/', { replace: true })
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Invalid OTP'
      toast.error('Verification failed', msg)
      setOtp(Array(6).fill(''))
      inputRefs.current[0]?.focus()
    },
  })

  const handleChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1)
    const next = [...otp]
    next[index] = digit
    setOtp(next)
    if (digit && index < 5) inputRefs.current[index + 1]?.focus()
    if (next.every((d) => d) && digit) {
      setTimeout(() => verifyMutation.mutate(next.join('')), 0)
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (text.length === 6) {
      const digits = text.split('')
      setOtp(digits)
      inputRefs.current[5]?.focus()
      setTimeout(() => verifyMutation.mutate(digits.join('')), 100)
    }
  }

  const filledCount = otp.filter(Boolean).length

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #fff7ed 100%)' }}>
      <div className="w-full max-w-[420px]">

        {/* Header */}
        <div className="text-center mb-7">
          <div className="relative inline-flex">
            <div className="w-[68px] h-[68px] bg-green-500 rounded-[20px] flex items-center justify-center shadow-lg shadow-green-200">
              <ShieldCheck className="w-8 h-8 text-white" strokeWidth={1.8} />
            </div>
          </div>
          <h1 className="text-[22px] font-bold text-gray-900 mt-4 leading-tight">Verify your number</h1>
          {name && <p className="text-gray-500 mt-0.5 text-sm font-medium">Hi {name}!</p>}
          <p className="text-gray-400 mt-1 text-sm">
            Code sent to <span className="font-semibold text-gray-700">+91 {phone}</span>
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-7">

          {/* Info banner */}
          <div className="flex items-center gap-2.5 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-6">
            <span className="text-lg">📱</span>
            <p className="text-xs text-blue-700 leading-snug">
              Enter the 6-digit OTP sent to your mobile number via SMS.
              {isNewUser && ' Check your messages.'}
            </p>
          </div>

          {/* OTP Inputs */}
          <div className="flex gap-2.5 justify-center mb-3" onPaste={handlePaste}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                disabled={verifyMutation.isPending}
                className={`
                  w-11 h-12 text-center text-lg font-bold rounded-xl border-2 transition-all focus:outline-none
                  ${digit ? 'border-orange-400 bg-orange-50 text-orange-700' : 'border-gray-200 bg-gray-50 text-gray-900'}
                  focus:border-orange-500 focus:bg-orange-50
                  disabled:opacity-60 disabled:cursor-not-allowed
                `}
              />
            ))}
          </div>

          {/* Progress indicator */}
          <div className="flex justify-center gap-1 mb-5">
            {otp.map((digit, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-200 ${digit ? 'w-6 bg-orange-400' : 'w-2 bg-gray-200'}`}
              />
            ))}
          </div>

          {/* Verify Button */}
          <Button
            onClick={() => verifyMutation.mutate(otp.join(''))}
            disabled={filledCount < 6}
            loading={verifyMutation.isPending}
            className="w-full h-11 rounded-xl text-sm font-semibold shadow-md shadow-green-200 bg-green-500 hover:bg-green-600 shadow-none"
          >
            {verifyMutation.isPending ? 'Verifying…' : `Verify${filledCount < 6 ? ` (${filledCount}/6)` : ' & Continue'}`}
          </Button>

          {/* Resend */}
          <div className="text-center mt-4 text-sm text-gray-500">
            Didn't receive it?{' '}
            {countdown > 0 ? (
              <span>
                Resend in{' '}
                <span className="font-semibold text-orange-500 tabular-nums">
                  0:{countdown.toString().padStart(2, '0')}
                </span>
              </span>
            ) : (
              <button
                onClick={() => resendMutation.mutate()}
                disabled={resendMutation.isPending}
                className="text-orange-500 font-semibold hover:underline disabled:opacity-50 transition-opacity"
              >
                {resendMutation.isPending ? 'Sending…' : 'Resend OTP'}
              </button>
            )}
          </div>
        </div>

        <p className="text-center mt-4">
          <Link
            to={isNewUser ? '/signup' : '/login'}
            className="text-orange-500 hover:underline text-xs"
          >
            ← Change number
          </Link>
        </p>
      </div>
    </div>
  )
}
