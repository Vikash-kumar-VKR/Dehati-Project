import React, { useState, useEffect } from 'react';
import { IoIosAddCircle, IoIosPin, IoIosContact, IoIosCall } from "react-icons/io";
import { useAuth } from "../Context/AuthContext";
import { useForm } from 'react-hook-form';
import api from "../../api/Oxios";
import AddressAddbyOrder from './AddressAddbyOrder';

const UserAddressList = () => {
    const [openAddress, setOpenAddress] = useState(false);
    const [userData, setUserData] = useState(null); 
    const { token } = useAuth();
    const { reset } = useForm();

    const fetchCurrentData = async () => {
        const activeToken = token || localStorage.getItem("userToken");
        if (!activeToken) return;
        try {
            const res = await api.get("api/auth/my-account", {
                headers: { Authorization: `Bearer ${activeToken}` }
            });
            const data = res.data?.responseBody;
            if (data) {
                setUserData(data); 
                reset(data);
            }
        } catch (error) {
            console.error("Failed to fetch user data", error);
        }
    };

    useEffect(() => {
        fetchCurrentData();
    }, [token]);

    return (
        <div className="max-w-2xl mx-auto p-4">
            {!openAddress ? (
                <div className="space-y-6">    
                    <div onClick={() => setOpenAddress(true)}
                        className="flex flex-col items-center justify-center border-2 border-dashed border-amber-300 rounded-2xl p-8 bg-amber-50/30 cursor-pointer hover:bg-amber-50 hover:border-amber-500 transition-all group"
                    > <IoIosAddCircle className="text-amber-500 group-hover:scale-110 transition-transform" size={40} />
                        <span className="mt-2 font-bold text-amber-700">Update / Add Address</span>
                    </div>
                   


                    {userData && (
                        <div className="bg-white border border-amber-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -z-0 opacity-50" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2 text-amber-600">
                                        <IoIosPin size={24} />
                                        <span className="font-bold uppercase tracking-wider text-sm">Saved Address</span>
                                    </div>
                                    <button onClick={() => setOpenAddress(true)}
                                        className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full hover:bg-amber-100"
                                    >  EDIT
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                            <IoIosContact size={20} />
                                        </div>
                                        <div>
                                            <p className="text-lg font-bold text-gray-800 leading-none">{userData.fullName}</p>
                                            <p className="text-xs text-gray-500 mt-1">{userData.email}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-4 py-4 border-t border-b border-dashed border-gray-100">
                                        <div>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">Phone</p>
                                            <p className="text-sm font-semibold text-gray-700">{userData.phoneNumber}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">Location</p>
                                            <p className="text-sm font-semibold text-gray-700">{userData.city}, {userData.state}</p>
                                        </div>
                                    </div>

                                    <div className="mt-2">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Full Address</p>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {userData.address}, {userData.block}, {userData.district}, {userData.state} - <span className="font-bold text-gray-800">{userData.zipCode}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    
                </div>
            ) : (

                /* 3. The Form Component */
                <div className="animate-fadeIn">
                    <AddressAddbyOrder 
                        onClose={() => {
                            setOpenAddress(false);
                            fetchCurrentData();
                        }} 
                    />
                   
                </div>
            )}
        </div>
    );
};

export default UserAddressList;