"use client"
import React, { useState, useEffect, useRef } from 'react';
import loginimage from "@/app/(auth)/Images/phone.png";
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { setCookie } from 'cookies-next'; // Import cookies-next library

function OtpVerification() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [expiryTime, setExpiryTime] = useState<Date | null>(null);

  // Load expiry time from storage
  useEffect(() => {
    const expiry = sessionStorage.getItem("otpExpiry");
    if (expiry) {
      const expiryDate = new Date(expiry);
      setExpiryTime(expiryDate);
      const now = new Date();
      const remaining = Math.floor((expiryDate.getTime() - now.getTime()) / 1000);

      if (remaining > 0) {
        setTimer(remaining);
        setCanResend(false);
      } else {
        setTimer(0);
        setCanResend(true);
      }
    }
  }, []);

  // Timer effect
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }
    setOtp(newOtp);
  };

  const handleVerifyOtp = async () => {
    const otpString = otp.join('');
    const email = sessionStorage.getItem("otpEmail");

    if (!email) {
      toast.error("Email not found. Please restart verification.");
      return;
    }

    if (otpString.length !== 6) {
      toast.error('Please enter complete 6-digit OTP');
      return;
    }

    setIsVerifying(true);
    try {
      const res = await fetch('http://localhost:4000/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: otpString }),
      });

      const data = await res.json();
      
      if (data.otpExpiresAt) {
        sessionStorage.setItem("otpExpiry", data.otpExpiresAt);
        setExpiryTime(new Date(data.otpExpiresAt));
      }

      if (res.ok) {
        // Set token in cookies after successful verification
        if (data.token) {
          try { localStorage.setItem('authToken', data.token); } catch {}
          // Set cookie with 7-day expiration
          setCookie('authToken', data.token, { 
            maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
            path: '/',
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: 'localhost'
          });
        }
        
        toast.success("You are registered successfully!");
        setTimeout(() => {
          router.push('/');
        }, 1000);
      } else {
        toast.error(data.message || 'Invalid OTP. Please try again.');
      }
    } catch (error) {
      toast.error('Something went wrong. Try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    const email = sessionStorage.getItem("otpEmail");

    if (!email) {
      toast.error("Email not found. Please restart verification.");
      return;
    }

    try {
      const res = await fetch('http://localhost:4000/api/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.info('New OTP sent to your Email');
        if (data.otpExpiresAt) {
          sessionStorage.setItem("otpExpiry", data.otpExpiresAt);
          const expiryDate = new Date(data.otpExpiresAt);
          setExpiryTime(expiryDate);
          const remaining = Math.floor((expiryDate.getTime() - Date.now()) / 1000);
          setTimer(remaining);
          setCanResend(false);
        } else {
          setTimer(60); // fallback
          setCanResend(false);
        }
        setOtp(['', '', '', '', '', '']);
      } else {
        toast.error(data.message || 'Failed to resend OTP');
      }
    } catch (error) {
      toast.error('Something went wrong. Try again.');
    }
  };

  return (
    <div className="flex flex-col md:flex-col lg:flex-row justify-between items-center p-4 gap-10">
      <div className="w-full lg:w-[919px] h-auto mt-[50px] flex justify-center">
        <Image src={loginimage || "/placeholder.svg"} alt="loginimage" className="w-full max-w-md lg:max-w-none" />
      </div>

      <div className="flex flex-col mb-20 lg:mr-25 gap-6 w-full max-w-md">
        <div className="text-3xl lg:text-4xl">Verify Your Phone</div>
        <div>Enter the 6-digit code sent to your phone number</div>

        <div className="flex flex-col gap-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => { inputRefs.current[index] = el; }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-12 h-12 text-center text-xl font-semibold border-b-2 border-gray-300 focus:border-[#DB4444] outline-none transition-colors"
                inputMode="numeric"
                pattern="[0-9]*"
              />
            ))}
          </div>

          <div className="text-center">
            {timer > 0 ? (
              <p className="text-gray-600">
                Resend available in: <span className="font-semibold text-[#DB4444]">{formatTime(timer)}</span>
              </p>
            ) : (
              <p className="text-green-500">You can now resend OTP</p>
            )}
          </div>

          <div className="flex justify-center">
            <button 
              onClick={handleVerifyOtp}
              disabled={isVerifying || otp.join('').length !== 6}
              className="bg-[#DB4444] text-white px-4 py-4 rounded w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isVerifying ? 'Verifying...' : 'Verify OTP'}
            </button>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={handleResendOtp}
              disabled={!canResend}
              className="bg-white text-[#DB4444] px-4 py-4 rounded border border-[#DB4444] w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
            >
              Resend OTP
            </button>
          </div>

          <p className="text-center text-gray-500">
            Didn't receive the code?{" "}
            <span className="text-black underline cursor-pointer">
              <Link href="/login">Back to Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default OtpVerification;