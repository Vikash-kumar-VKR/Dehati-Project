import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import logo4 from '../assets/Imaige/fav_icon.png'
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import api from '../../api/Oxios';

const SignUp = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const {
        register,
        handleSubmit,
        setError,
        getValues,
        formState: { errors },
    } = useForm({
        mode: "onBlur"
    });
   
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [showOtp, setShowOtp] = useState(false);





    const onSubmitEmail = async (data) => {
        setIsLoading(true);
        try {
            console.log('Send OTP to:', data.email);
            const res = await api.put("api/customer/generate-otp", null,
                {
                    params: { email: data.email }
                }
            );
            toast.success(res?.data?.message || 'OTP has been sent to your email',{ className: "big-toast" });
            console.log("helloo", res)
            setShowOtp(true);

        } catch (error) {

            const msg = error?.response?.data?.message || 'Failed to send OTP. Try again.';
            if (msg === 'Email already registered') {
                setError('email', { type: 'manual', message: msg });
            }
            toast.error(msg,{ className: "big-toast" });
            console.error(error);
 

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
    if (otp.length < 6) {
        setOtpError("Invalid OTP");
        return;
    }

    setIsLoading(true);
    try {
        const res = await api.put(
            "/api/customer/verify-otp",
            null,
            {
                headers: {
                    email: getValues("email"),
                    otp: otp
                }
            }
        );

        toast.success(res.data.message || "OTP Verified!",{ className: "big-toast" });

        // ✅ CORRECT TOKEN READ
        const tempToken =
            res.data?.responseBody?.token || res.data?.responseBody;

        navigate("/user_details", {
            state: {
                email: getValues("email"),
                token: tempToken
            }
        });

    } catch (error) {
        toast.error(error?.response?.data?.message || "OTP expired or invalid",{ className: "big-toast" });
    } finally {
        setIsLoading(false);
    }
};



 


    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4 ">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <div className="relative bg-gradient-to-r from-amber-500 to-orange-600 py-5  text-center">
                        <img src={logo4} alt="Dehati Logo" className="ml-23 h-32 object-contain drop-shadow-lg" />
                        <h1 className="absolute top-3/5 left-3/5 -translate-x-1/2 -translate-y-1/2 text-6xl font-extrabold text-white drop-shadow-2xl">
                            देहाती
                        </h1>
                    </div>


                    <div className="px-10 py-12">
                        {!showOtp ? (
                            <>
                                <h2 className="text-3xl font-bold text-center text-amber-700 mb-8"> Create Account </h2>
                                <form onSubmit={handleSubmit(onSubmitEmail)} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2"> Email Address*</label>
                                        <input type="email" placeholder="Enter your email"
                                            {...register('email', {
                                                required: 'Email is required', pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Please enter a valid email', },
                                            })}
                                            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-amber-300 focus:border-amber-500 transition text-lg"
                                        />
                                        {errors.email && (<p className="mt-2 text-sm text-red-600">{errors.email.message}</p>)}
                                    </div>

                                    <button type="submit" className={`w-full  text-white font-bold py-4 rounded-xl shadow-lg transform hover:scale-105 transition duration-200 text-lg  ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-amber-500 to-orange-600 hover:bg-amber-700"}`} >
                                        {isLoading ? "Processing..." : "Send OTP"}
                                    </button>
                                </form>
                            </>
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

                        {/* Login Link */}
                        <p className="text-center text-gray-600 mt-10">
                            Already have an account?{' '}
                            <Link to="/Login_User" className="text-amber-600 font-semibold hover:underline" >  Login </Link>
                        </p>
                    </div>


                    <div className="bg-gray-50 px-8 py-5 text-center text-xs text-gray-500">
                        <p>By continuing, you agree to देहाती's{' '}
                            <Link to="/terms" className="text-amber-600 font-medium">   Terms & Conditions </Link>{' '}
                            and{' '}
                            <Link to="/privacy" className="text-amber-600 font-medium">  Privacy Policy </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
