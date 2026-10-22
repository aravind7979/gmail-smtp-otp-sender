import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [password, setPassword] = useState('')

  const [otpSent, setOtpSent] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Loading states for better user feedback
  const [isSendingOtp, setIsSendingOtp] = useState(false)
  const [isSigningUp, setIsSigningUp] = useState(false)

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleOtpChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return

    const newOtp = [...otp]
    newOtp[index] = value.substring(value.length - 1)
    setOtp(newOtp)

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // 1. Send OTP to Backend API
  const handleSendOtp = async () => {
    if (!email) {
      alert('Please enter your email first!')
      return
    }

    setIsSendingOtp(true)
    try {
      const response = await fetch('http://127.0.0.1:8000/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email }),
      })

      const data = await response.json()

      if (response.ok) {
        setOtpSent(true)
      } else {
        alert(data.detail || 'Failed to send OTP')
      }
    } catch (error) {
      console.error(error)
      alert('Cannot connect to backend server. Make sure FastAPI is running!')
    } finally {
      setIsSendingOtp(false)
    }
  }

  // 2. Submit Signup form to Backend API
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()

    const enteredOtp = otp.join('')
    if (enteredOtp.length < 4) {
      alert('Please enter the full 4-digit OTP!')
      return
    }

    setIsSigningUp(true)
    try {
      const response = await fetch('http://127.0.0.1:8000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          otp: parseInt(enteredOtp, 10),
          password: password,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert('🎉 Account created successfully!')
        // Reset the form
        setEmail('')
        setOtp(['', '', '', ''])
        setPassword('')
        setOtpSent(false)
      } else {
        alert(`❌ Error: ${data.detail || 'Signup failed'}`)
      }
    } catch (error) {
      console.error(error)
      alert('Cannot connect to backend server. Make sure FastAPI is running!')
    } finally {
      setIsSigningUp(false)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Create Account</h2>
        <p className="subtitle">Enter your details to register</p>

        <form onSubmit={handleSignup} className="form">
          {/* Email Field with Verify Email Button */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="email-input-wrapper">
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setOtpSent(false)
                }}
                required
              />
              <button
                type="button"
                className="btn-send-otp"
                onClick={handleSendOtp}
                disabled={isSendingOtp}
              >
                {isSendingOtp ? 'Sending...' : 'Verify Email'}
              </button>
            </div>
            {otpSent && (
              <p className="otp-success-msg">OTP is sent to your email.</p>
            )}
          </div>

          {/* 4 Digit OTP Square Boxes */}
          <div className="form-group">
            <label>Enter 4-digit OTP</label>
            <div className="otp-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  className="otp-box"
                  value={digit}
                  ref={(el) => (inputRefs.current[index] = el)}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
            </div>
          </div>

          {/* Password Field with Show/Hide Toggle */}
          <div className="form-group">
            <label htmlFor="password">Strong Password</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="btn-toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Sign Up Button */}
          <button type="submit" className="btn-signup" disabled={isSigningUp}>
            {isSigningUp ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
