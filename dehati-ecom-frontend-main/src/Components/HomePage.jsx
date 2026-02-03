import React, { useContext, useEffect, useState, useRef } from 'react'
import background from './assets/Imaige/backgroundHom.jpeg'
import returnitem from './assets/Imaige/return.png'
import moneylow from './assets/Imaige/money-bag.png'
import money from './assets/Imaige/money.png'
import dehatibg3 from './assets/Imaige/dehatibg3.png'
import { Card } from './Cards/Card'
import Category from './Category'
import { MyContext } from './Context/Context'
import Lottie from "lottie-react";
import { motion, AnimatePresence } from 'framer-motion';
import loadingAnimation from "../assets/lottie/loader.json";


import { TypeAnimation } from 'react-type-animation';
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage = () => {
    const productsSectionRef = useRef(null);
    const {
        Data,
        fetchProducts,
        setSearchText, 
        isLoading,
        searchText,
        hasMore
    } = useContext(MyContext);
     const scrollToProducts = () => {
        productsSectionRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };
    const isSearching = searchText && searchText.trim().length > 0;


    useEffect(() => {
        if (searchText !== undefined) {
            fetchProducts(searchText, true); 
            
            if (searchText.trim().length > 0) {
                setTimeout(() => scrollToProducts(), 300);
            }
        }
    }, [searchText]);

  

   useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + window.scrollY + 700 >= document.documentElement.scrollHeight) {
                if (!isLoading && hasMore) {
                    fetchProducts(searchText, false); 
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isLoading, hasMore, searchText]);

    const uniqueData = Array.from(new Map(Data.map(item => [item.id, item])).values());
   
   return (
        <>
            {/* Hero Section */}
            <div className='w-full relative bg-cover bg-center flex flex-col justify-center h-40 md:h-130 mt-10' style={{ backgroundImage: `url(${background})` }}>
                <div className='md:ml-20 ml-3 h-full'>
                    <div className="space-y-8 md:mt-10 relative h-full">
                        <div className="overflow-visible py-2 flex flex-col mt-10 md:mt-20">
                            <h1 className="font-hindi text-2xl md:text-5xl md:pt-10 font-extrabold text-white drop-shadow-lg leading-tight">समझदारी भरी</h1>
                            <div className="flex items-center">
                                <TypeAnimation
                                    sequence={["असली खरीदारी", 2000, "शुद्ध खरीदारी", 2000, "देसी खरीदारी", 2000]}
                                    speed={30}
                                    repeat={Infinity}
                                    wrapper="h2"
                                    className="font-hindi text-3xl md:text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 drop-shadow-lg block leading-relaxed"
                                />
                            </div>
                        </div>
                        <div className="flex hidden md:block flex-col sm:flex-row gap-4 w-30 md:w-auto">
                            <button onClick={scrollToProducts} className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-orange-500 text-white md:px-4 md:py-4 cursor-pointer rounded-2xl font-black md:text-xl shadow-lg hover:scale-105 transition-all group">
                                अभी खरीदें (Shop Now) <ShoppingCart className="hidden md:block" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Bar */}
            <div className='h-10 hidden md:flex gap-9 w-[97%] border rounded-lg mt-7 ml-6 justify-center items-center text-gray-700 font-medium'>
                <div className='flex'><img src={returnitem} className='h-5 mr-1' /> 7 Days Easy Return</div>
                <div className='flex'><img src={money} className='h-5 mr-1' /> Cash on Delivery</div>
                <div className='flex'><img src={moneylow} className='h-5 mr-1' /> Lowest Prices</div>
            </div>

            <div className="flex flex-col md:ml-20 mt-6 ">
                <div className='flex gap-4'>
                    <p ref={productsSectionRef} className="font-heading text-2xl md:text-4xl font-bold text-gray-800 ">
                        Staple<span className="text-amber-700">s</span>
                    </p>
                    <p ref={productsSectionRef} className="font-heading text-2xl md:text-4xl font-bold text-gray-800 ">
                        ( मुख्य खाद्य<span className="text-amber-700"> पदार्थ )</span>
                    </p>
                </div>
                <div className="h-1.5 w-20 bg-amber-700 rounded-full mt-2"></div>
            </div>


            <Category />

            <div style={{ backgroundImage: `url(${dehatibg3})` }} className='w-full bg-cover bg-center h-40 md:h-100 mt-10'></div>


            <div className="flex flex-col md:ml-20 mt-6 ">
                <p ref={productsSectionRef} className="font-heading text-2xl md:text-4xl font-bold text-gray-800 ">
                    Products <span className="text-amber-700">For You</span>
                </p>
                <div className="h-1.5 w-20 bg-amber-700 rounded-full mt-2"></div>
            </div>

            <div className='m-5 gap-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 justify-items-center'>
                <AnimatePresence mode='popLayout'>
                    {uniqueData.map((item, index) => (
                        <motion.div
                            key={`${item.id}-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: (index % 5) * 0.1 }}
                        >
                            <Card
                                item={item}
                                id={item.id}
                                product={{
                                    product_name: item.product_name,
                                    weight: item.weight,
                                    image: item.image === "string" ? "" : item.image
                                }}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Loading Indicator at Bottom */}
                {isLoading && (
                    <div className="col-span-full flex justify-center py-10">
                         <div className="w-40 h-40">
                            <Lottie animationData={loadingAnimation} loop={true} />
                         </div>
                    </div>
                )}

                {!isLoading && uniqueData.length === 0 && (
                     <div className="col-span-full text-center py-10 text-gray-500">
                        कोई आइटम नहीं मिला (No items found)
                     </div>
                )}
            </div>


        </> 
    )
}

export default HomePage;