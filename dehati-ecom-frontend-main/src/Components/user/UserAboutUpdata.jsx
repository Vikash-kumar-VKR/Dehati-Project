import React, { useState, useEffect } from "react"; // Added useEffect
import { useForm } from 'react-hook-form';
import toast, { ToastBar } from 'react-hot-toast';
import api from "../../api/Oxios";
import { useNavigate } from "react-router-dom";
import bgImage from '../assets/Imaige/fav_icon.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera, faUser } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from "../Context/AuthContext";

const UserAboutUpdata = () => { 
    const [isLoading, setIsLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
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
                    // Set image preview if it exists
                    if (userData.profilePhotoPath) {
                        setImagePreview(userData.profilePhotoPath);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };

        fetchCurrentData();
    }, [reset, token]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                toast.error("File size should be less than 2MB");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setImagePreview(base64String);
                setValue("profilePhotoPath", base64String, { shouldValidate: true });
            };
            reader.readAsDataURL(file);
        }
    };

    const onSubmitDetails = async (data) => {
        const activeToken = token || localStorage.getItem("userToken");
        if (!activeToken) {
            toast.error("Session expired.", { className: "big-toast" });
            navigate("/login");
            return;
        }

        try {
            setIsLoading(true);
            let finalImageUrl = data.profilePhotoPath; 
            // IMAGE UPLOAD if new image selected (Base64)
            if (data.profilePhotoPath && data.profilePhotoPath.startsWith('data:image')) {
                toast.loading("Uploading image...", { id: "upload" });
                const cleanBase64 = data.profilePhotoPath.split(',')[1];
                const uploadRes = await api.post("api/customer/upload-base64-images-on-s3-bucket",
                    [cleanBase64],
                    {
                        headers: {
                            Authorization: `Bearer ${activeToken}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );
                finalImageUrl = uploadRes.data?.responseBody?.[0] || "";
                toast.success("Image uploaded!", { id: "upload", className: "big-toast" });
            }

            const finalPayload = {
                ...data,
                profilePhotoPath: finalImageUrl,
                block: data.district
            };

            const res = await api.put("api/customer/update-profile", finalPayload, {
                headers: {
                    Authorization: `Bearer ${activeToken}`,
                    'Content-Type': 'application/json'
                }
            });

            if (res.status === 200 || res.data.status === 200) {
                toast.success("Profile updated!", { className: "big-toast" });
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
                setTimeout(() => navigate('/profile'), 1500);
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
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-2xl mx-auto my-10 border border-gray-100">
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 py-6 text-center">
                <img src={bgImage} alt="Logo" className="mx-auto h-16 object-contain mb-2" />
                <h2 className="text-3xl font-extrabold text-white tracking-wide">
                    Update <span className="text-amber-900">Profile</span>
                </h2>
            </div>

            <div className="flex flex-col items-center justify-center mt-6 mb-2">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-full border-4 border-amber-400 overflow-hidden bg-amber-50 flex items-center justify-center shadow-inner">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <FontAwesomeIcon icon={faUser} className="text-amber-200 text-5xl" />
                        )}
                    </div>
                    <label className="absolute bottom-1 right-1 bg-orange-600 text-white w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-700 transition-all shadow-lg border-2 border-white">
                        <FontAwesomeIcon icon={faCamera} />
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                    </label>
                </div>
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
                        <input type="text" placeholder="City" {...register('city', { required: true })} className="w-full px-4 py-2 rounded-xl border border-gray-300" />
                        <input type="text" placeholder="District" {...register('district', { required: true })} className="w-full px-4 py-2 rounded-xl border border-gray-300" />
                        <input type="text" placeholder="State" {...register('state', { required: true })} className="w-full px-4 py-2 rounded-xl border border-gray-300" />
                    </div>

                    <textarea placeholder="Full Address" rows="2" {...register('address', { required: true })} className="w-full px-4 py-3 rounded-xl border border-gray-300 outline-none"></textarea>

                    <button type="submit" disabled={isLoading} className={`w-full text-white font-bold py-4 rounded-xl shadow-lg transition duration-200 ${isLoading ? "bg-gray-400" : "bg-gradient-to-l from-amber-500 to-orange-600 hover:scale-[1.01]"}`}>
                        {isLoading ? "Saving..." : "Update Profile"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UserAboutUpdata;