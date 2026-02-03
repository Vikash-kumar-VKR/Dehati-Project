import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from "../../api/Oxios";
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from "react-router-dom";
import bgImage from '../assets/Imaige/fav_icon.png';
import { useAuth } from "../Context/AuthContext";
const LoginUser = () => {


    const [isChecked, setIsChecked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth()

    const {
        register,
        handleSubmit,
        setValue,
        setError,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        const savedEmail = localStorage.getItem("rememberedEmail");
        if (savedEmail) {
            setValue("email", savedEmail);
            setIsChecked(true);
        }
    }, [setValue]);
    const [showpassword, setShowpassword] = useState(false);

    const onSubmitUser = async (data) => {
        try {
            setIsLoading(true);
            const res = await api.post("api/auth/login", null, {
                headers: {
                    email: data.email,
                    password: data.password,
                },
            });

            const responseData = res.data?.responseBody;
            const token = responseData?.token;
            if (!token) throw new Error("Token missing");

            const userData = {

                number: responseData?.user?.userDetail?.phoneNumber,
                fullName: responseData?.user?.userDetail?.fullName,
                profilePic: responseData?.user?.userDetail?.profilePhotoPath,
                email: data.email,
            };
            login(userData, token);
            if (isChecked) {
                localStorage.setItem("rememberedEmail", data.email);
            } else {
                localStorage.removeItem("rememberedEmail");
            }

            toast.success("Login successful", {className: "big-toast",});

            navigate("/");
            console.log("User number:", userData.number);

        } catch (error) {
            const msg = error?.response?.data?.message || "Invalid Username or Password";
            setError("password", { type: "manual", message: msg });
            toast.error(msg,{ className: "big-toast" });
        } finally {
            setIsLoading(false);

        }
    };



    return (
        <>


            <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-500 to-orange-600 py-3 text-center">
                            <img src={bgImage} alt="Logo" className="mx-auto h-29 object-contain" />
                            <h2 className="mb-3 text-3xl font-extrabold text-white tracking-wide text-center">
                                Welcome to <span className="text-amber-700">देहाती</span>
                            </h2>
                        </div>

                        <div className="p-8 pt-10">
                            <form onSubmit={handleSubmit(onSubmitUser)} className="space-y-6">

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2"> Email Address* </label>
                                    <input type="email" placeholder="Enter your email"
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Invalid email address', },
                                        })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-amber-300 focus:border-amber-500 transition"
                                    />
                                    {errors.email && (<p className="mt-1 text-sm text-red-600">{errors.email.message}</p>)}
                                </div>


                                <div className=" relative flex flex-col">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2"> Password*</label>
                                    <input type={showpassword ? "text" : "password"} placeholder="Enter your password"
                                        {...register('password', {
                                            required: 'Password is required',
                                            minLength: { value: 6, message: 'Password must be at least 6 characters', },
                                        })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300  focus:outline-none focus:ring-4 focus:ring-amber-300 focus:border-amber-500 transition" />
                                    {errors.password && (<p className="mt-1 text-sm text-red-600">{errors.password.message}</p>)}


                                    <span onClick={() => setShowpassword(!showpassword)} className=" absolute right-4 top-[42px] cursor-pointer text-gray-500 hover:text-amber-600"  >
                                        <FontAwesomeIcon icon={showpassword ? faEyeSlash : faEye} className="" />
                                    </span>
                                </div>

                                <div className="flex items-center space-x-2 mt-4">
                                    <input type="checkbox" id="rememberMe" checked={isChecked}
                                        onChange={(e) => setIsChecked(e.target.checked)}
                                        className="w-4 h-4 text-amber-600 bg-gray-100 border-gray-300 rounded focus:ring-amber-500 focus:ring-2" />
                                    <label htmlFor="rememberMe" className="text-sm text-gray-700 cursor-pointer select-none">
                                        Remember me
                                    </label>
                                </div>

                                <button type="submit" className={`w-full text-white font-bold py-4 cursor-pointer rounded-xl shadow-lg transform hover:scale-105 transition duration-200  ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-l from-amber-500 to-orange-600 hover:bg-amber-600"}`}>
                                    {isLoading ? "Signing In..." : "Sign In"}
                                </button>
                            </form>

                            {/* Links */}
                            <div className="mt-6 flex justify-between text-sm">
                                <Link to="/sign_up" className="text-amber-600 hover:text-amber-700 font-medium hover:underline" >  Create New Account  </Link>
                                <Link to="/forget_password" className="text-amber-600 hover:text-amber-700 font-medium hover:underline">
                                    Forgot Password?
                                </Link>
                            </div>


                            <div className="my-8 flex items-center hidden md:flex">
                                <div className="flex-1 border-t border-gray-300"></div>
                                <span className="px-4 text-sm text-gray-500">or</span>
                                <div className="flex-1 border-t border-gray-300"></div>
                            </div>
                            {/* Admin Access Section */}
                            <div className="mt-8 text-center md:block hidden ">
                                <p className="text-sm text-gray-500 mb-2">Are you an administrator?</p>
                                <Link to="/admin" className="inline-block px-6 py-2 text-sm font-semibold text-amber-700 border border-amber-500 rounded-lg hover:bg-amber-50 transition-colors duration-200" >
                                    Go to Admin Portal
                                </Link>
                            </div>
                        </div> 

                        {/* Footer Terms */}

                        <div className="bg-gray-50 px-8 py-6 text-center text-xs text-gray-600">
                            <p>
                                By continuing, you agree to देहाती{' '}
                                <Link to="/terms_conditions" className="text-amber-600 font-medium hover:underline">
                                    Terms & Conditions
                                </Link>{' '} and{' '}
                                <Link to="/privacy_policy" className="text-amber-600 font-medium hover:underline"> Privacy Policy </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
};

export default LoginUser;
