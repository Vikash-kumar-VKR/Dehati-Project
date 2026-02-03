import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import api from "../../api/Oxios";
import { useAuth } from "../Context/AuthContext";

const ChangePasswordbyToken = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [rshowPassword, setRShowPassword] = useState(false);
    const [passwordMatch, setPasswordMatch] = useState(false)
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { token } = useAuth();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();


    const confirmPassword = watch("confirmPassword");
    const password = watch("password");


    const onResetPassword = async (data) => {
        try {
            setIsLoading(true);
            const activeToken = token || localStorage.getItem("userToken");

            if (!activeToken) {
                toast.error("Session expired. Please login again.", { className: "big-toast" });
                navigate("/");
                return;
            }
            const response = await api.put('api/customer/change-password', null, {
                headers: {
                    'accept': '*/*',
                    'newPassword': data.password,
                    'Authorization': `Bearer ${activeToken}`
                }
            });
            if (response.data.status === 200 || response.data.message === "Password changed successfully") {
                toast.success(response.data.message || "Password updated successfully!", { className: "big-toast" });
                setTimeout(() => navigate('/'), 2000);
            }
        } catch (error) {

            const errorMsg = error.response?.data?.message || "Something went wrong. Please try again.";
            toast.error(errorMsg, { className: "big-toast" });
            if (error.response?.status === 401) {
                toast.error("Invalid session. Please login again.", { className: "big-toast" });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen rounded-lg bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">

                    <div className="bg-amber-500 p-8 text-center text-white">
                        <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <ShieldCheck size={32} />
                        </div>
                        <h2 className="text-2xl font-bold">Secure Your Account</h2>
                        <p className="text-amber-100 text-sm mt-1">Please enter your new password below</p>
                    </div>

                    <form onSubmit={handleSubmit(onResetPassword)} className="p-8 space-y-5">
                        <div className="relative">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">New Password*</label>
                            <div className="relative mt-1">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Lock size={18} />
                                </span>
                                <input type={showPassword ? "text" : "password"}
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: { value: 6, message: "Minimum 6 characters" }
                                    })}
                                    className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all outline-none"
                                    placeholder="••••••••"
                                />

                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password.message}</p>}
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Confirm New Password*</label>
                            <div className="relative mt-1">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">  <CheckCircle2 size={18} />
                                </span>
                                <input type={rshowPassword ? "text" : "password"}
                                    {...register("confirmPassword", {
                                        required: "Please confirm your password",
                                        validate: value => value === password || "Passwords do not match"
                                    })}
                                    className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all outline-none"
                                    placeholder="••••••••"
                                />
                            </div>
                            <button type="button" onClick={() => setRShowPassword(!rshowPassword)}
                                className="absolute right-4 mt-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-600"
                            >
                                {rshowPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 ml-1">{errors.confirmPassword.message}</p>}
                        </div>

                        <div className="bg-slate-50 p-4 rounded-2xl space-y-2">

                            {/* Password Match Indicator */}

                            <div className="flex items-center gap-3">
                                <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${watch("confirmPassword") && password === watch("confirmPassword")
                                        ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
                                        : watch("confirmPassword") ? 'bg-red-500' : 'bg-slate-300'
                                    }`} />

                                <p className={`text-sm font-medium transition-colors duration-300 ${watch("confirmPassword") && password === watch("confirmPassword")
                                        ? 'text-green-600' : watch("confirmPassword")
                                            ? 'text-red-500' : 'text-slate-500'
                                    }`}>
                                    {watch("confirmPassword") && password === watch("confirmPassword")
                                        ? "Passwords matched!" : watch("confirmPassword") ? "Passwords do not match"
                                            : "Please confirm your password"}
                                </p>
                            </div>



                        </div>
                        <button type="submit" disabled={isLoading}
                            className={`w-full py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 transform active:scale-[0.98] transition-all
                                ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110'}`}
                        >
                            {isLoading ? "Updating..." : "Update Password"}
                            {!isLoading && <ArrowRight size={18} />}
                        </button>

                    </form>
                </div>


            </div>
        </div>
    );
};

export default ChangePasswordbyToken;