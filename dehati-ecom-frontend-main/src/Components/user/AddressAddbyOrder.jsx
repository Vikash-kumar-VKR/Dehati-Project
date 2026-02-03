import React, { useState, useEffect } from "react"; // Added useEffect
import { useForm } from 'react-hook-form';
import toast, { ToastBar } from 'react-hot-toast';
import api from "../../api/Oxios";
import { useNavigate } from "react-router-dom";
import bgImage from '../assets/Imaige/fav_icon.png';
import { useAuth } from "../Context/AuthContext";
const AddressAddbyOrder = ({ onClose }) => {

    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { token } = useAuth();
    const { register, handleSubmit, setValue, reset, watch, formState: { errors } } = useForm();

    useEffect(() => {
        const fetchCurrentData = async () => {
            const activeToken = token || localStorage.getItem("userToken");
            if (!activeToken) return;
            try {
                const res = await api.get("api/auth/my-account", {
                    headers: { Authorization: `Bearer ${activeToken}` }
                });
                const userData = res.data?.responseBody;
                if (userData) {
                    reset(userData);
                }
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };

        fetchCurrentData();
    }, [reset, token]);
    const onSubmitDetails = async (data) => {
        const activeToken = token || localStorage.getItem("userToken");
        if (!activeToken) {
            toast.error("Session expired.", { className: "big-toast" });
            navigate("/login");
            return;
        }

        try {
            setIsLoading(true);
            const res = await api.put("api/customer/update-profile",
                data, {
                headers: {
                    Authorization: `Bearer ${activeToken}`,
                    "Content-Type": "application/json"
                }
            }
            );
            const msg = res.data?.message || "Profile updated successfully";
            toast.success(msg, { className: "big-toast" });
          
             onClose();
        } catch (error) {
            const errorMsg =
                error.response?.data?.message || "Something went wrong";
            toast.error(errorMsg, { className: "big-toast" });
            if (error.response?.status === 401) {
                navigate("/login");
            }
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-2xl mx-auto my-10 border border-gray-100">
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 py-6 text-center">
                <img src={bgImage} alt="Logo" className="mx-auto h-16 object-contain mb-2" />
                <h2 className="text-3xl font-extrabold text-white tracking-wide">
                    Full Address
                </h2>
            </div>



            <div className="p-8">
                <form onSubmit={handleSubmit(onSubmitDetails)} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name*</label>
                            <input type="text" {...register('fullName', { required: 'Name is required' })} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-amber-300 outline-none transition" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Gender*</label>
                            <select {...register('gender', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white outline-none focus:ring-4 focus:ring-amber-300">
                                <option value="MALE">Male</option>
                                <option value="FEMALE">Female</option>
                                <option value="OTHER">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number*</label>
                            <input type="text" {...register('phoneNumber', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Zip Code*</label>
                            <input type="number" {...register('zipCode', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">City*</label>
                            <input placeholder="City" {...register('city', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">District*</label>
                            <input type="text" placeholder="District" {...register('district', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">State*</label>
                            <input type="text" placeholder="State" {...register('state', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none" />
                        </div>

                    </div>

                    <label className="block text-sm font-semibold text-gray-700 mb-1">Full Address*</label>
                    <textarea placeholder="Full Address" rows="2" {...register('address', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none"></textarea>

                    <button type="submit" disabled={isLoading} className={`w-full cursor-pointer text-white font-bold py-4 rounded-xl shadow-lg transition duration-200 ${isLoading ? "bg-gray-400" : "bg-gradient-to-l from-amber-500 to-orange-600 hover:scale-[1.01]"}`}>
                        {isLoading ? "Saving..." : "Update Profile"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddressAddbyOrder;