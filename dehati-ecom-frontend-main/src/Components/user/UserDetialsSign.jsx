import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/Oxios';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from "../Context/AuthContext";

const UserDetialsSign = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        setError,
        formState: { errors, isSubmitting },
    } = useForm();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [rshowPassword, setRShowPassword] = useState(false);
    const passwordValue = watch("password");
    const confirmPasswordValue = watch("confirmPassword");






    useEffect(() => {
        console.log("Received State:", location.state);
        if (location.state?.email) {
            setValue("email", location.state.email);
        }
    }, [location.state]);

    const password = watch("password");

    const onSubmit = async (data) => {
    try {
        const res = await api.post("/api/auth/signup", {
            fullName: data.fullName,
            email: data.email,
            password: data.password,
            phoneNumber: data.mobile,
            profileImageUrl: ""
        });

        // ✅ CORRECT TOKEN ACCESS
        const token =
            res.data?.responseBody?.token || res.data?.responseBody;

        if (!token) {
            toast.error("Token missing from backend");
            return;
        }

        const userData = {
            fullName: data.fullName,
            email: data.email,
            phoneNumber: data.mobile
        };

        login(userData, token);

        toast.success("Account created successfully!");
        navigate("/");

    } catch (error) {
        toast.error(error?.response?.data?.message || "Signup failed");
    }
};




    return (
        <div className="min-h-screen relative bg-slate-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-amber-600 tracking-tight">Create Account</h1>

                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name*</label>
                            <input type="text" placeholder="Enter your Full Name"
                                {...register('fullName', { required: 'Full Name is required' })}
                                className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.fullName ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-indigo-500'}`}
                            />
                            {errors.fullName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.fullName.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number*</label>
                            <input type="number" placeholder="Enter 10 digit number"
                                {...register('mobile', {
                                    required: 'Mobile number is required',
                                    pattern: { value: /^[0-9]{10}$/, message: 'Invalid mobile number' }
                                })}
                                className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-indigo-500'}`}
                            />
                            {errors.mobile && <p className="text-red-500 text-xs mt-1 font-medium">{errors.mobile.message}</p>}
                        </div>



                        <input type="hidden" placeholder="Email"  {...register('email',)} />


                        <div className='relative'>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password*</label>
                            <input type={showPassword ? "text" : "password"} placeholder="••••••••"
                                {...register('password', {
                                    required: 'Password is required',
                                    minLength: { value: 6, message: 'Minimum 6 characters' }
                                })}
                                className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.password ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-indigo-500'}`}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-indigo-600"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                            {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password.message}</p>}
                        </div>

                        <div className='relative'>
                            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm Password*</label>
                            <input type={rshowPassword ? "text" : "password"} placeholder="••••••••"
                                {...register('confirmPassword', {
                                    required: 'Please confirm your password',
                                    validate: (value) => value === password || "Passwords do not match"
                                })}
                                className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.confirmPassword ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-indigo-500'}`}
                            />
                            <button type="button" onClick={() => setRShowPassword(!rshowPassword)}
                                className="absolute right-3 top-1/2 mt-4 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-indigo-600"
                            >
                                {rshowPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-medium">{errors.confirmPassword.message}</p>}
                        </div>


                        {/* Password Match Indicator */}
                        <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${confirmPasswordValue && passwordValue === confirmPasswordValue
                                ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
                                : confirmPasswordValue ? 'bg-red-500' : 'bg-slate-300'
                                }`} />

                            <p className={`text-sm font-medium transition-colors duration-300 ${confirmPasswordValue && passwordValue === confirmPasswordValue
                                ? 'text-green-600' : confirmPasswordValue
                                    ? 'text-red-500' : 'text-slate-500'
                                }`}>
                                {confirmPasswordValue && passwordValue === confirmPasswordValue
                                    ? "Passwords matched!" : confirmPasswordValue ? "Passwords do not match"
                                        : "Please confirm your password"}
                            </p>
                        </div>

                        <button type="submit" disabled={isSubmitting}
                            className="w-full cursor-pointer bg-amber-600 text-white py-3 rounded-xl font-bold hover:bg-amber-700 active:scale-[0.98] transition-all shadow-md hover:shadow-lg disabled:bg-amber-400 disabled:cursor-not-allowed mt-4"
                        >
                            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
                        </button>
                    </form>


                    <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                        <p className="text-gray-600 text-sm">
                            Already have an account?{' '}
                            <Link to="/login" className="text-amber-600 font-bold hover:underline">Login </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetialsSign;