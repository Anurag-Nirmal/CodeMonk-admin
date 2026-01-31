import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('email');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { requestOTP, verifyOTP } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await requestOTP(email);
    result.success ? setStep('otp') : setError(result.message);

    setLoading(false);
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await verifyOTP(email, otp);
    result.success ? navigate('/admin/problems') : setError(result.message);

    setLoading(false);
  };

  const handleBack = () => {
    setStep('email');
    setOtp('');
    setError('');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* 🔥 Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/adminBg.jpg')" }}
      />

      {/* 🌑 Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/60" />

      {/* 🌟 Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl
                      bg-white/10 backdrop-blur-xl border border-white/20
                      shadow-2xl">

        <h2 className="text-3xl  text-white text-center mb-6 font-extralight">
          Admin Login
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-400 text-red-200 rounded">
            {error}
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleEmailSubmit} className="space-y-4">

            <div>
              <label className="block text-sm text-gray-200 mb-1">
                Email (@mnnit.ac.in)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mnnit.ac.in"
                className="w-full px-4 py-3 rounded-lg bg-black/40 text-white
                           border border-white/20 placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-blue-600 text-white
                         hover:bg-blue-700 transition font-semibold"
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>

          </form>
        ) : (
          <form onSubmit={handleOTPSubmit} className="space-y-4">

            <div>
              <label className="block text-sm text-gray-200 mb-1">
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                }
                placeholder="000000"
                maxLength="6"
                className="w-full px-4 py-3 text-center text-2xl tracking-widest
                           rounded-lg bg-black/40 text-white
                           border border-white/20
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full py-3 rounded-lg bg-blue-600 text-white
                         hover:bg-blue-700 transition font-semibold"
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>

            <button
              type="button"
              onClick={handleBack}
              className="w-full py-2 rounded-lg text-gray-300
                         hover:text-white transition"
            >
              ← Back
            </button>

          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
