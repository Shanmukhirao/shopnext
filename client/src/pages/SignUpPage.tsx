import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { UserPlus, Phone, User, Smartphone } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { authService } from '@/services'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'

export default function SignUpPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string }>({})
  const navigate = useNavigate()
  const toast = useToast()

  const mutation = useMutation({
    mutationFn: () => authService.sendOTP(phone, name.trim()),
    onSuccess: () => {
      toast.success('OTP Sent!', `A 6-digit code was sent to +91 ${phone}`)
      navigate('/verify-otp', { state: { phone, name: name.trim(), isNewUser: true } })
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to send OTP. Please try again.'
      toast.error('Could not send OTP', msg)
    },
  })

  const validate = () => {
    const errs: typeof fieldErrors = {}
    if (!name.trim() || name.trim().length < 2) errs.name = 'Minimum 2 characters required'
    if (!/^[6-9]\d{9}$/.test(phone)) errs.phone = 'Enter a valid 10-digit Indian mobile number'
    setFieldErrors(errs)
    if (errs.name) toast.warning('Check your name', errs.name)
    else if (errs.phone) toast.warning('Check your number', errs.phone)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) mutation.mutate()
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #fff7ed 0%, #ffffff 50%, #fffbeb 100%)' }}>
      <div className="w-full max-w-[420px]">

        {/* Header */}
        <div className="text-center mb-7">
          <div className="relative inline-flex">
            <div className="w-[68px] h-[68px] bg-orange-500 rounded-[20px] flex items-center justify-center shadow-lg shadow-orange-200">
              <UserPlus className="w-8 h-8 text-white" strokeWidth={1.8} />
            </div>
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
          </div>
          <h1 className="text-[22px] font-bold text-gray-900 mt-4 leading-tight">Create your account</h1>
          <p className="text-gray-400 mt-1 text-sm">Join ShopNest — free forever</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-7">

          {/* Full Name */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setFieldErrors((p) => ({ ...p, name: undefined }))
                }}
                placeholder="e.g. Rahul Sharma"
                className={`pl-10 h-11 rounded-xl border-gray-200 focus:border-orange-400 transition-colors ${fieldErrors.name ? 'border-red-400 bg-red-50' : ''}`}
                autoFocus
              />
            </div>
            {fieldErrors.name && (
              <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-red-400" />
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div className="mb-5">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Mobile Number
            </label>
            <div className="relative flex">
              <div className="flex items-center gap-1.5 px-3.5 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl shrink-0">
                <span className="text-base leading-none">🇮🇳</span>
                <span className="text-sm font-semibold text-gray-700">+91</span>
              </div>
              <div className="relative flex-1">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                    setFieldErrors((p) => ({ ...p, phone: undefined }))
                  }}
                  placeholder="9876543210"
                  className={`pl-9 h-11 rounded-l-none rounded-r-xl border-gray-200 focus:border-orange-400 ${fieldErrors.phone ? 'border-red-400 bg-red-50' : ''}`}
                  maxLength={10}
                />
              </div>
            </div>
            {fieldErrors.phone ? (
              <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-red-400" />
                {fieldErrors.phone}
              </p>
            ) : (
              <p className="text-[11px] text-gray-400 mt-1.5">OTP will be sent to this number via SMS</p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="button"
            onClick={handleSubmit}
            className="w-full h-11 rounded-xl text-sm font-semibold shadow-md shadow-orange-200 hover:shadow-orange-300 transition-shadow"
            loading={mutation.isPending}
          >
            <Phone className="w-4 h-4" />
            {mutation.isPending ? 'Sending OTP…' : 'Send OTP'}
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-[11px] text-gray-400 font-medium">ALREADY A MEMBER?</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          <Link to="/login">
            <Button variant="outline" className="w-full h-10 rounded-xl text-sm font-medium border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-colors">
              Login to your account
            </Button>
          </Link>
        </div>

        {/* Footer */}
        <p className="text-[11px] text-center text-gray-400 mt-5 leading-relaxed">
          By signing up you agree to our{' '}
          <a href="#" className="text-orange-500 hover:underline">Terms</a>
          {' '}and{' '}
          <a href="#" className="text-orange-500 hover:underline">Privacy Policy</a>
        </p>
        <p className="text-center mt-3 text-sm">
          <Link to="/" className="text-orange-500 hover:underline text-xs">← Back to Home</Link>
        </p>
      </div>
    </div>
  )
}
