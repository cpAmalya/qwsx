
import React, { useState } from 'react';
import { Mail, Smartphone, ArrowRight, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AuthProps {
  onLogin: (emailOrPhone: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [step, setStep] = useState<'input' | 'otp' | 'success'>('input');
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [inputValue, setInputValue] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const navigate = useNavigate();

  const handleAuthAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup') {
      if (inputValue) {
        setStep('otp');
      }
    } else {
      if (inputValue && password) {
        setStep('success');
        onLogin(inputValue);
        setTimeout(() => navigate('/'), 2000);
      }
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.every(v => v !== '')) {
      setStep('success');
      onLogin(inputValue);
      setTimeout(() => navigate('/'), 2000);
    }
  };

  const toggleMode = (newMode: 'login' | 'signup') => {
    setMode(newMode);
    setStep('input');
    setInputValue('');
    setPassword('');
    setOtp(['', '', '', '', '', '']);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-[2rem] premium-shadow p-8 border border-gray-100 overflow-hidden relative">
        
        <div className="relative z-20">
          {step === 'input' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-center mb-8 border-b border-gray-100">
                <button 
                  type="button"
                  onClick={() => toggleMode('login')}
                  className={`pb-4 px-6 text-sm font-bold transition-all border-b-2 ${mode === 'login' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400'}`}
                >
                  Log In
                </button>
                <button 
                  type="button"
                  onClick={() => toggleMode('signup')}
                  className={`pb-4 px-6 text-sm font-bold transition-all border-b-2 ${mode === 'signup' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-400'}`}
                >
                  Join Us
                </button>
              </div>

              <h2 className="text-3xl font-black text-gray-900 mb-2">
                {mode === 'login' ? 'Welcome Back.' : 'Create Account.'}
              </h2>
              <p className="text-gray-500 mb-8 font-medium">
                {mode === 'login' ? 'Enter your details to access your collection.' : 'Verify your identity to start your hobby journey.'}
              </p>
              
              <form onSubmit={handleAuthAction} className="space-y-6">
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => { setMethod('email'); setInputValue(''); }}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${method === 'email' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMethod('phone'); setInputValue(''); }}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${method === 'phone' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
                  >
                    Mobile
                  </button>
                </div>

                <div className="relative">
                  {method === 'email' ? (
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                  ) : (
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                  )}
                  <input
                    required
                    type={method === 'email' ? 'email' : 'tel'}
                    placeholder={method === 'email' ? 'Email Address' : 'Mobile Number'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600/20 font-medium text-gray-900 block"
                  />
                </div>

                {mode === 'login' && (
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                    <input
                      required
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600/20 font-medium text-gray-900 block"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold flex items-center justify-center group transition-all"
                >
                  {mode === 'login' ? 'Log In' : 'Send Verification Code'}
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>

              <p className="mt-8 text-center text-xs text-gray-400">
                {mode === 'signup' 
                  ? 'One-time verification required for new accounts.' 
                  : 'Secure authentication for the ScaleCraze elite.'}
              </p>
            </div>
          )}

          {step === 'otp' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black text-gray-900 mb-2">Verify it's You.</h2>
              <p className="text-gray-500 mb-8 font-medium">We sent a 6-digit code to <span className="text-indigo-600 font-bold">{inputValue}</span></p>
              
              <div className="flex justify-between gap-2 mb-8">
                {otp.map((val, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-full h-14 text-center text-2xl font-black bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-600 transition-all text-gray-900"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleVerify}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition-all"
              >
                Verify & Complete Signup
              </button>

              <button 
                type="button"
                onClick={() => setStep('input')}
                className="w-full mt-4 text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors"
              >
                Didn't get the code? Change details
              </button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">
                {mode === 'login' ? 'Welcome Back!' : 'Account Verified!'}
              </h2>
              <p className="text-gray-500 font-medium">Enjoy the ScaleCraze collection.</p>
            </div>
          )}
        </div>

        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default Auth;
