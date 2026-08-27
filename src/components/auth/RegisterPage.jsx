import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaEnvelope, FaLock, FaChrome, FaArrowLeft, FaEye, FaEyeSlash, FaUser } from 'react-icons/fa';
import { IoReload } from 'react-icons/io5';

export default function RegisterPage() {
  const { registerWithEmail, signInWithGoogle, openAuthPage, closeAuthPage } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setSubmitting(true);
    try {
      await registerWithEmail(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAF9]">
      {/* Kiri - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <button
            onClick={closeAuthPage}
            className="mb-6 p-2 rounded-md text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
            title="Back"
          >
            <FaArrowLeft size={18} />
          </button>

          <h2 className="text-2xl font-semibold text-black mb-1">Create account</h2>
          <p className="text-sm text-gray-500 mb-8">Start your design system journey</p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogle}
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors mb-4"
          >
            {submitting ? <IoReload size={16} className="animate-spin" /> : <FaChrome size={16} />}
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Full Name</label>
              <div className="relative">
                <FaUser size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Email</label>
              <div className="relative">
                <FaEnvelope size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Password</label>
              <div className="relative">
                <FaLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <FaLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-4 py-2.5 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? <IoReload size={14} className="animate-spin" /> : null}
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-500">
            Already have an account?{' '}
            <button
              onClick={() => openAuthPage('login')}
              className="text-black font-medium hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>

      {/* Kanan - Branding (hanya desktop) */}
      <div className="hidden lg:flex w-1/2 bg-black items-center justify-center p-12">
        <div className="max-w-md">
          <div className="mb-8">
            <span className="text-3xl font-bold text-white tracking-tight">GWD</span>
          </div>
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Join GWD
          </h1>
          <p className="text-lg text-gray-400 mb-10">
            Create your account and start building consistent design systems in minutes.
          </p>
          <div className="space-y-3 text-sm text-gray-500">
            <p>• No credit card required</p>
            <p>• Free to use for personal projects</p>
            <p>• Export your tokens anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
}