import { useState } from 'react';
import { LogIn, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showOtp) {
      setShowOtp(true);
    } else {
      await login(email, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-amber-600 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 border-4 border-orange-600 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-rose-600 rotate-45"></div>
      </div>

      <div className="relative w-full max-w-md mx-4">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden border-t-4 border-amber-600">
          <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 p-8 text-white text-center relative">
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <pattern id="pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="2" fill="currentColor" />
                </pattern>
                <rect width="100" height="100" fill="url(#pattern)" />
              </svg>
            </div>
            <div className="relative">
              <div className="inline-block p-3 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                <Shield className="w-12 h-12" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Seva Portal</h1>
              <p className="text-amber-100">Government Scheme Management</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                placeholder="user@example.com"
                required
                disabled={showOtp}
              />
              <p className="mt-2 text-xs text-gray-500">
                Try: admin@gov.in, officer@gov.in, enum@gov.in, or user@gov.in
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                placeholder="Enter your password"
                required
                disabled={showOtp}
              />
            </div>

            {showOtp && (
              <div className="animate-fadeIn">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Two-Factor OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  required
                />
                <p className="mt-2 text-xs text-green-600">OTP sent to your registered mobile</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <LogIn className="w-5 h-5" />
              {showOtp ? 'Verify & Login' : 'Continue'}
            </button>

            <div className="text-center pt-4 border-t border-gray-200">
              <a href="#" className="text-sm text-amber-700 hover:text-amber-800 font-medium">
                Forgot Password?
              </a>
            </div>
          </form>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-8 py-4 text-center border-t border-amber-100">
            <p className="text-xs text-gray-600">
              Secured by Government of India Authentication System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
