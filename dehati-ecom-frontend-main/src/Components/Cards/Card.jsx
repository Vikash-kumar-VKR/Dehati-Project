import React, { useState } from 'react'
import { FaPlus, FaMinus, FaChevronDown, FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { addToCart } from '../redux/cartSlice';
import { useDispatch } from "react-redux";
import toast, { ToastBar } from 'react-hot-toast';
import Lottie from "lottie-react";
import Offerlottie from '../../assets/lottie/Offer.json'

export const Card = ({ product, id }) => {
    const dispatch = useDispatch();

    const [selectedWeight, setSelectedWeight] = useState(product.weight[0].size);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const weightOptions = product.weight;
    const selectedVariant = weightOptions.find((w) => w.size === selectedWeight);
    const currentPrice = selectedVariant?.price;
    const stock = selectedVariant?.quantityInStock ?? 1;
    const handleAddToCart = () => {

        const cartItem = {
            id: `${id}-${selectedWeight}`,
            productId: id,
            product_name: product.product_name,
            variantId: selectedVariant.variantId,
            image: product.image,
            price: currentPrice,
            mrp: selectedVariant.mrp,
            size: selectedWeight,
            quantity: 1
        };

        console.log("MRP2:", cartItem.mrp);


        dispatch(addToCart(cartItem));

        toast.success(`${product.product_name} (${selectedWeight}) added!`, { className: "big-toast" });
    };

    const getFirstWords = (text, count = 3) => {
        if (!text) return "";
        return text.split(" ").slice(0, count).join(" ");
    };

const discountPercent = selectedVariant?.mrp && currentPrice
  ? Math.round(((selectedVariant.mrp - currentPrice) / selectedVariant.mrp) * 100)
  : 0;



    return (
        < >
            <div className="md:w-60 md:h-105 w-44 mt-6  bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <Link to={`/product/${id}`}>
                    <div className="relative">
                        <img src={product.image}
                            alt="Fresh Milk" className="w-full md:h-50 h-40 object-cover rounded-t-lg" />

                    </div>
                </Link>

                <div className="md:p-3 p-2">
                    <div className="mb-2">
                        <h3 className="md:text-xl font-bold text-gray-800"> {getFirstWords(product.product_name, 3)}</h3>
                    </div>

                    <div className="mb-1 relative">
                        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full border-2 border-blue-100 rounded-xl py-1 px-2 flex items-center justify-between hover:border-blue-300 transition-all bg-blue-50 hover:bg-blue-100" >
                            <div className="flex items-center">
                                <div>
                                    <span className="font-bold text-gray-800">{selectedWeight}</span>
                                    <span className="text-gray-500 text-sm ml-2">(Pack of 1)</span>
                                </div>
                            </div>
                            <FaChevronDown className={`text-blue-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <div className='flex justify-between'>

                            <span className="text-blue-600  text-sm">Free Delivery</span>
                            <div className="text-green-600  font-medium mt-1 ml-2 md:ml-0 ">
                                <span className=" rounded-full rounded flex gap-1">
                                    <Lottie className='h-5'
                                        animationData={Offerlottie} loop={true}
                                    />{discountPercent}% off</span>
                            </div>
                        </div>

                        {/* Dropdown Options */}
                        {isDropdownOpen && (
                            <div className="absolute top-full left-0 right-0  bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-10 animate-fadeIn">
                                {weightOptions.map((option) => (
                                    <button
                                        key={option.size} onClick={() => { setSelectedWeight(option.size); setIsDropdownOpen(false); }}
                                        className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors ${selectedWeight === option.size ? 'bg-blue-50' : ''}`}>
                                        <div className="flex items-center">
                                            <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center mr-3 ${selectedWeight === option.size ? 'border-blue-500' : 'border-gray-300'}`}>
                                                {selectedWeight === option.size && (
                                                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                                )}
                                            </div>
                                            <span className="font-medium">{option.size}</span>
                                        </div>
                                        <span className="font-bold text-blue-600">₹{option.price}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    {/* Price and Add to Cart */}
                    <div className="flex md:items-center flex-col md:flex-row justify-between">
                        <div className='flex md:flex-col my-2 md:my-0'>

                            <div className="flex items-baseline">
                                <span className="text-3xl font-bold text-gray-900">₹{currentPrice}</span>
                            </div>
                            <p className="text-green-600 text-sm font-medium mt-3 ml-2 md:ml-0">
                                <span className="bg-green-100 px-2 py-1 rounded">Save ₹{selectedVariant.mrp - currentPrice}</span>
                            </p>
                        </div>


                        <button onClick={handleAddToCart} disabled={stock <= 0}
                            className={`bg-gradient-to-r from-blue-600 to-blue-700  text-white font-bold py-3 px-6 rounded-xl flex items-center     transition-all shadow-md
                                    ${stock === 0 ? "opacity-50 cursor-not-allowed"
                                    : "hover:scale-105 active:scale-95 hover:from-blue-700 hover:to-blue-800"}
                                `}
                        >
                            <FaShoppingCart className="mr-2" />  Add
                        </button>

                    </div>
                </div>
            </div>
        </>
    )
}
