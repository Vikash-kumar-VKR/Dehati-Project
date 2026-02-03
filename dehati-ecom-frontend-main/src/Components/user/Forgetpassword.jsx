import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import logo4 from '../assets/Imaige/fav_icon.png';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/Oxios';

const Forgetpassword = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);


    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [showOtp, setShowOtp] = useState(false);

    const {
        register,
        handleSubmit,
        setError,
        getValues,
        formState: { errors },
    } = useForm({
        mode: "onBlur"
    });
    
    const onSubmitEmail = async (data) => {
        setIsLoading(true);
        try {
            const res = await api.put("api/auth/forgot-password", null,
                {
                    headers: {
                        email: data.email
                    }
                }
            );

            toast.success(res?.data?.message || "OTP sent to your email",{ className: "big-toast" });
            setShowOtp(true);

        } catch (error) {
            const msg =
                error?.response?.data?.message || "Server error";

            setError("email", { type: "manual", message: msg });
            toast.error(msg,{ className: "big-toast" });
        } finally {
            setIsLoading(false);
        }
    };

    const handleOtpChange = (e) => {
        const value = e.target.value;
        if (!/^\d*$/.test(value)) return;
        setOtp(value);
        if (value.length < 6) {
            setOtpError('OTP must be 6 digits');
        } else {
            setOtpError('');
        }
    }; 

    // ✅ Verify OTP
    const verifyOtp = async () => {
        if (otp.length !== 6) {
            setOtpError('Please enter a valid 6-digit OTP');
            return;
        }
        setIsLoading(true);
        try {
            const res = await api.put("api/auth/verify-otp-for-forgot-password", null,
                {
                    headers: {
                        email: getValues('email'),
                        otp: otp
                    }
                });
            const msg = res?.data?.message || "OTP verified successfully";
            toast.success(msg ,{ className: "big-toast" });

            navigate('/Login_User', {
                state: {
                    email: getValues('email')
                }
            });


        } catch (error) {
            const msg = error?.response?.data?.message || 'Invalid OTP';
            toast.error(msg,{ className: "big-toast" });

        }

    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden border border-white/20">


                <div className="relative w-full h-30 bg-gradient-to-r from-amber-500 to-orange-600 flex  justify-center items-center p-6 text-white">
                    <img src={logo4} alt="Logo" className=" h-30  pointer-events-none" />
                    <h2 className="text-5xl font-black mt-6 ">देहाती</h2>

                </div>

                <div className="py-10 px-8 sm:px-12">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">Forgot Password ?</h1>

                    </div>
                    {!showOtp ? (
                        <form onSubmit={handleSubmit(onSubmitEmail)} className="space-y-6">
                            <div className="space-y-1">
                                <label htmlFor="email" className="block text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                                    Email Address*
                                </label>
                                <input id="email" type="email" placeholder="name@email.com"
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i, message: "Invalid email address" }
                                    })}
                                    className={`w-full px-5 py-4 bg-gray-50 border-2 rounded-2xl transition-all duration-300 outline-none
                                    ${errors.email
                                            ? 'border-red-400 focus:border-red-500'
                                            : 'border-transparent focus:border-amber-500 focus:bg-white focus:shadow-md'
                                        }`}
                                />
                                {errors.email && (<p className="text-red-500 text-xs font-semibold mt-1 ml-1"> {errors.email.message}</p>)}
                            </div>

                            <button type="submit" disabled={isLoading}
                                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-4 rounded-2xl shadow-lg 
                                hover:shadow-amber-200/50 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed
                                transition-all duration-300 text-lg tracking-wide"
                            >
                                {isLoading ? "Sending OTP..." : "Send OTP"}

                            </button>
                        </form>
                    ) : (
                        <div className="space-y-8 text-center">
                            <div>
                                <h3 className="text-2xl font-bold text-amber-700 mb-4"> Enter OTP </h3>
                                <p className="text-gray-600 mb-6"> We've sent a 6-digit code to your email </p>
                            </div>

                            <div className="flex justify-center">
                                <input type="text" value={otp} onChange={handleOtpChange} maxLength={6} placeholder="------"
                                    className="w-72 px-6 py-5 text-3xl tracking-widest text-center letter-spacing-4 border-2 border-amber-400 rounded-2xl focus:outline-none focus:border-amber-600 focus:ring-4 focus:ring-amber-200 transition font-mono"
                                />
                            </div>

                            {otpError && (<p className="text-red-600 font-medium">{otpError}</p>)}

                            <button onClick={verifyOtp}
                                className={` ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600  hover:bg-green-800 "} text-white font-bold px-10 py-4 rounded-xl shadow-lg transform hover:scale-105 transition duration-200 text-lg`} >
                                {isLoading ? "Verifying..." : "Verify & Continue"}
                            </button>


                        </div>
                    )}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <p className="text-center text-sm text-gray-600 font-medium">
                            Suddenly remembered ?{'      '}
                            <Link to="/Login_User" className="text-amber-600 hover:text-orange-700 font-bold underline underline-offset-4 transition-colors">
                                Back to Login
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Forgetpassword;