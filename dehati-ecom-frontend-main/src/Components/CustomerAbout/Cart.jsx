import React, { useEffect, useState } from "react";
import itemimaige from "../assets/Imaige/pulses.jpg";
import { IoCloseSharp, IoAddOutline, IoRemoveOutline } from "react-icons/io5";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../redux/cartSlice";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from '../../api/Oxios';
import toast from 'react-hot-toast';
const Cart = () => {
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const { token } = useAuth();
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const cartItems = useSelector(state => state.cart.items);
    const totalMRP = cartItems.reduce((acc, item) =>
        acc + (Number(item.mrp) || Number(item.price) + 50) * (item.quantity || 1), 0
    );
    const totalAmount = cartItems.reduce((acc, item) =>
        acc + Number(item.price) * (item.quantity || 1), 0
    );
    const totalDiscount = totalMRP - totalAmount;


    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCurrentData = async () => {
            const activeToken = token || localStorage.getItem("userToken");
            if (!activeToken) return;
            try {
                const res = await api.get("api/auth/my-account", {
                    headers: { Authorization: `Bearer ${activeToken}` }
                });
                const userData = res.data?.responseBody;
                setUser(userData);
                console.log(userData)
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };

        fetchCurrentData();
    }, [token]);



    const handleCheckout = async () => {
        // 1. Check Login
        if (!token) {
            toast.error("Please login first!");
            navigate("/Login_User");
            return;
        }
     

        // 2. Strict Address Validation
        // We check if user object exists, and if address is actually present
        const hasNoAddress = !user ||
            user.address === null ||
            user.address === "null" ||
            user.address.trim() === "";

        if (hasNoAddress) {
            toast.error("Delivery address missing! Redirecting to Edit Profile...", {
                duration: 3000,
                position: "top-center",
                icon: '📍',
                style: {
                    borderRadius: '10px',
                    background: '#333',
                    color: '#fff',
                },
            });
            setTimeout(() => {
                navigate("/profile", { state: { activeSection: "EditProfile" } });
            }, 2000);
            return;
        }
        setLoading(true);
        try {
            const orderData = {
                items: cartItems.map(item => ({
                    variantId: parseInt(item.variantId || item.id),
                    quantity: item.quantity
                }))
            };

            const response = await api.post('/api/customer/place-order', orderData, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            // handleCheckout ke andar replace karein:
            if (response.status === 200) {
                toast.success("Order Placed Successfully!", { id: "checkout-toast" });
                dispatch(clearCart());
                navigate("/profile");
            }
        } catch (error) {
            const errorMsg = error.response?.data?.message || "Order Failed";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="w-full flex flex-col md:flex-row justify-center gap-10 md:p-6">

                {/* Left Side: Product Details */}
                <div className="w-full md:w-2/3 bg-white shadow-lg rounded-xl p-6 border border-gray-200">
                    <p className="text-2xl font-bold mb-5 border-b pb-2 text-amber-600"> 🛒 Product Details </p>

                    {cartItems.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-xl text-gray-500">Your cart is empty 🛒</p>
                        </div>
                    ) : (
                        cartItems.map((item, index) => {
                            const itemMRP = (Number(item.mrp) || Number(item.price) + 50);
                            return (
                                <div key={index} className="flex gap-5 mt-6 p-4 border rounded-lg shadow-sm hover:shadow-md transition bg-gray-50" >
                                    <img src={item.image || itemimaige} alt="" className="w-28 h-28 object-cover rounded-lg" />

                                    <div className="flex flex-col w-full">
                                        <div className="flex items-center mt-2">
                                            <div className="flex flex-col w-full">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="text-xl font-semibold text-gray-900"> {item.product_name} </p>
                                                        {/* Individual Item Price based on quantity */}
                                                        <p className="text-lg font-bold text-green-700"> ₹{item.price * item.quantity} </p>
                                                        <p className="text-xs text-gray-400 line-through">MRP: ₹{itemMRP * item.quantity}</p>
                                                    </div>

                                                    <button onClick={() => dispatch(removeFromCart(item.id))} className="flex items-center gap-1 text-red-600 hover:text-red-800 font-medium text-sm" >
                                                        <IoCloseSharp className="text-xl" /> Remove
                                                    </button>
                                                </div>

                                                <div className="flex flex-wrap gap-4 mt-3 items-center text-sm text-gray-600">
                                                    <p> Size: <span className="font-semibold">{item.size || item.selectedVariant?.sizeAttribute}</span> </p>

                                                    {/* Quantity Controls - Design exactly as you provided */}
                                                    <div className="flex items-center h-10 border-2 border-gray-100 md:ml-10 rounded-2xl p-1 bg-gray-50 shadow-inner">
                                                        <button
                                                            onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}
                                                            disabled={item.quantity <= 1}
                                                            className="p-1 hover:bg-white disabled:opacity-30 hover:shadow-sm rounded-xl transition-all text-gray-600"
                                                        >
                                                            <IoRemoveOutline size={18} />
                                                        </button>

                                                        <span className="px-4 font-bold text-gray-900 min-w-[30px] text-center">{item.quantity}</span>

                                                        <button
                                                            onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}
                                                            className="p-1 hover:bg-white hover:shadow-sm rounded-xl transition-all text-gray-600"
                                                        >
                                                            <IoAddOutline size={18} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Right Side: Price Details (Calculations Fixed) */}
                <div className="w-full md:w-1/3 bg-white shadow-lg rounded-xl p-6 border border-gray-200 h-fit">
                    <p className="text-xl font-bold text-amber-600 border-b pb-2">💰 Price Details </p>

                    <div className="mt-4 space-y-3 text-gray-700">
                        <div className="flex justify-between">
                            <p>Price ({cartItems.length} items)</p>
                            <p>₹{totalMRP}</p>
                        </div>

                        <div className="flex justify-between">
                            <p>Discount</p>
                            <p className="text-green-700">− ₹{totalDiscount}</p>
                        </div>

                        <div className="flex justify-between">
                            <p>Delivery Charges</p>
                            <p className="text-green-700 uppercase font-bold text-sm">Free</p>
                        </div>

                        <hr className="my-3" />

                        <div className="flex justify-between font-bold text-lg text-gray-900">
                            <p>Total Amount</p>
                            <p>₹{totalAmount}</p>
                        </div>

                        <p className="text-xs text-green-600 font-bold">You will save ₹{totalDiscount} on this order</p>
                    </div>
                    {/* Address Warning Box */}
                    {(user && (!user.address || user.address === "null")) && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg animate-pulse">
                            <p className="text-xs text-red-600 font-bold flex items-center gap-1">
                                ⚠️ Address Required: Please update your profile to place an order.
                            </p>
                        </div>
                    )}

                    <button
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0 || loading}
                        className={`w-full mt-6 py-3 font-semibold rounded-lg shadow-md transition active:scale-95 ${(user && (!user.address || user.address === "null"))
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-amber-600 hover:bg-amber-700 text-white"
                            }`}
                    >
                        {loading ? "Processing..." : "Order Now"}
                    </button>
                </div>
            </div>
        </>
    );
};

export default Cart;