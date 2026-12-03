import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';


const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  
  // State: Step 1 (Registration) ya Step 2 (OTP Verification)
  const [isOtpSent, setIsOtpSent] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 1. Register handler (OTP Mangwane ke liye)
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();

      if (res.ok) {
        alert('OTP sent to your email! Please enter it below.');
        setIsOtpSent(true); // OTP input box show karega
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong!');
    }
  };

  // 2. OTP Verify handler
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();

      if (res.ok) {
        alert('Email verified successfully!');
        login(data); // Context mein user data/token save karein
        navigate('/');
      } else {
        alert(data.message || 'Invalid OTP');
      }
    } catch (error) {
      console.error(error);
      alert('Verification failed!');
    }
  };



// Reusable classes
  const formCardClasses =
    "bg-[#18181b] p-10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] w-full max-w-[420px] flex flex-col gap-5 border border-white/5 relative overflow-hidden before:content-[''] before:absolute before:top-0 before:-left-1/2 before:w-[200%] before:h-1 before:bg-gradient-to-r before:from-transparent before:via-orange-500 before:to-transparent before:animate-shimmer";

  const inputClasses =
    "p-[15px] bg-[#09090b] border border-[#27272a] rounded-lg text-[15px] text-white outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 ease-in-out placeholder:text-zinc-600";

  const buttonClasses =
    "w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg shadow-[0_4px_20px_rgba(249,115,22,0.4)] transition-all duration-300 cursor-pointer disabled:opacity-50";


  return (
    <div className="flex justify-center items-center min-h-[70vh] px-4">
      {!isOtpSent ? (
        // Step 1: Registration Form
        <form onSubmit={handleRegisterSubmit} className={formCardClasses}>
          <h2 className="text-center text-[2rem] font-bold text-white mb-2.5">
            Create Your Account
          </h2>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClasses}
            required
          />

          <button type="submit"  className={buttonClasses}>
            Sign up
          </button>

          <p className="text-center mt-4 text-[#a1a1aa] text-sm">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-orange-500 font-semibold hover:underline transition-all"
            >
              Login
            </Link>
          </p>
        </form>
      ) : (
        // Step 2: OTP Verification Form
        <form onSubmit={handleOtpSubmit} className={formCardClasses}>
          <h2 className="text-center text-[2rem] font-bold text-white mb-2.5">
            Enter OTP
          </h2>

          <p className="text-center text-sm text-[#a1a1aa] -mt-2 mb-2">
            We have sent a 6-digit OTP to <br />
            <b className="text-white">{email}</b>
          </p>

          <input
            type="text"
            placeholder="• • • • • •"
            value={otp}
            maxLength={6}
            onChange={(e) => setOtp(e.target.value)}
            className={`${inputClasses} text-center tracking-widest text-lg font-bold`}
            required
          />

          <button type="submit" className={buttonClasses}>
            Verify & Complete
          </button>

          <button
            type="button"
            onClick={() => setIsOtpSent(false)}
            className="text-sm text-orange-500 hover:underline cursor-pointer bg-transparent border-0 self-center"
          >
            ← Change details
          </button>
        </form>
      )}
    </div>
  );
};

export default Register;