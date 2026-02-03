import React, { useContext, useEffect, useState } from 'react';
import { CiShoppingCart } from "react-icons/ci";
import { FiMessageSquare } from "react-icons/fi";
import { FaBox } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import toast from "react-hot-toast";
import { addToCart } from './redux/cartSlice';
import { useDispatch } from "react-redux";
import { MyContext } from '../Components/Context/Context';
import api from "../api/Oxios";
import { useNavigate } from 'react-router-dom';
import Lottie from "lottie-react";
import Offerlottie from '../assets/lottie/Offer.json'
import { useRef } from "react";
import RatingsReviews from './webCode/RatingsReviews';

const FullDetailsItem = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVariant, setActiveVariant] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const { setSelectedCategory } = useContext(MyContext);
  const imgBoxRef = useRef(null);
  const imgRef = useRef(null);
  const lensRef = useRef(null);
  const zoomRef = useRef(null);

  const [showZoom, setShowZoom] = useState(false);
  const handleMouseEnter = () => {
    setShowZoom(true);
    lensRef.current.style.opacity = "1";
  };

  const handleMouseLeave = () => {
    setShowZoom(false);
    lensRef.current.style.opacity = "0";
  };


  const handleMouseMove = (e) => {
    if (!imgBoxRef.current || !lensRef.current || !zoomRef.current) return;

    const imgBox = imgBoxRef.current;
    const lens = lensRef.current;
    const zoom = zoomRef.current;

    const rect = imgBox.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    let lensX = x - lens.offsetWidth / 2;
    let lensY = y - lens.offsetHeight / 2;

    // Boundary check
    if (lensX < 0) lensX = 0;
    if (lensY < 0) lensY = 0;
    if (lensX > imgBox.offsetWidth - lens.offsetWidth) {
      lensX = imgBox.offsetWidth - lens.offsetWidth;
    }
    if (lensY > imgBox.offsetHeight - lens.offsetHeight) {
      lensY = imgBox.offsetHeight - lens.offsetHeight;
    }

    lens.style.left = lensX + "px";
    lens.style.top = lensY + "px";

    const cx = zoom.offsetWidth / lens.offsetWidth;
    const cy = zoom.offsetHeight / lens.offsetHeight;

    zoom.style.backgroundSize =
      imgBox.offsetWidth * cx + "px " +
      imgBox.offsetHeight * cy + "px";

    zoom.style.backgroundPosition =
      "-" + lensX * cx + "px -" + lensY * cy + "px";
  };


  // --- Helper function to parse the description string ---
  const parseDescription = (desc) => {
    if (!desc) return null;

    // Regex to split by our specific headers
    const parts = desc.split(/(PRODUCT DESCRIPTION:|PRODUCT FEATURES:|PRODUCT SPECIFICATIONS:|PRODUCT DETAILS:|RETURN\/REPLACEMENT:)/g);

    const sections = {};
    for (let i = 1; i < parts.length; i += 2) {
      const header = parts[i].replace(":", "").trim();
      const content = parts[i + 1] ? parts[i + 1].trim() : "";
      if (content) sections[header] = content;
    }

    if (Object.keys(sections).length === 0) {
      return { "Description": desc };
    }

    return sections;
  };

  const handleBack = () => {
    setSelectedCategory(null);
    navigate("/", { replace: true });
  };


  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const res = await api.get(`/api/public/catalog/products/${id}`);
        if (res.data.status === 200) {
          const data = res.data.responseBody;
          setProduct(data);
          setMainImage(data.imageUrls[0]);
          setActiveVariant(data.variants[0]);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error("Product details load nahi ho payi");
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  if (loading) return <div className="p-20 text-center font-bold">Loading...</div>;
  if (!product) return <div className="p-20 text-center">Product not found!</div>;

  const descriptionSections = parseDescription(product.description);









  const handleAddToCart = () => {
    if (!activeVariant) {
      toast.error("Please select a size");
      return;
    }

    const cartItem = {

      id: `${product.productId}-${activeVariant.variantId}`,
      productId: product.productId,
      variantId: activeVariant.variantId,
      product_name: product.name,
      image: product.imageUrls?.[0],
      price: activeVariant.sellingPrice,
      mrp: activeVariant.mrp,
      size: activeVariant.sizeAttribute,
      quantity: 1,
    };

    dispatch(addToCart(cartItem));
    toast.success(`${product.name} (${activeVariant.sizeAttribute}) added to cart`);
  };
 


  const discountPercent =
  activeVariant?.mrp && activeVariant?.sellingPrice
    ? Math.round(
        ((activeVariant.mrp - activeVariant.sellingPrice) / activeVariant.mrp) * 100
      )
    : 0;



  return (
    <div className='mx-auto p-5 md:p-10'>

      <button onClick={handleBack} className="mb-6 hidden md:flex flex cursor-pointer items-center gap-2 text-amber-700 font-semibold hover:underline"
      >
        Go Back
      </button>

      <div className='flex md:flex-row flex-col gap-8 md:px-30'>

        {/* Left Side: Images */}
        <div className='md:w-1/2 relative'>
          <div className='flex gap-4 flex-col-reverse md:flex-row'>
            {/* Gallery Thumbnails */}
            <div className='flex md:flex-col space-y-3 space-x-2 md:space-x-0 overflow-x-auto'>
              {product.imageUrls.map((img, index) => (
                <img key={index} src={img} alt="thumb"
                  className={`w-20 h-20 object-cover p-1 rounded-md cursor-pointer border-2 
                    ${mainImage === img ? 'border-amber-600' : 'border-gray-300'}`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>



            {/* Main Image + Zoom */}
            <div className="relative flex-grow" ref={imgBoxRef}>
              <img src={mainImage}
                alt={product.name}
                ref={imgRef}
                className="max-h-[450px] w-full object-contain rounded-lg border-2 border-gray-100"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onMouseMove={handleMouseMove}
              />

              {/* Lens */}
              <div
                ref={lensRef}
                className="absolute border  border-gray-300 bg-white/40 pointer-events-none opacity-0"
                style={{ width: 150, height: 150 }}
              />
            </div>

            {/* Zoom Result */}
            {showZoom && (<div ref={zoomRef}
              className="hidden md:block absolute top-0 left-[110%] w-[600px] z-50 h-[550px] rounded-xl bg-white shadow-lg"
              style={{
                backgroundImage: `url(${mainImage})`,
                backgroundRepeat: "no-repeat",
              }}
            />
            )}


          </div>
        </div>

        {/* Right Side: Details */}
        <div className='md:w-1/2 p-4 space-y-6'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>{product.name}</h1>
            <p className='text-gray-500 mt-2'>{product.categoryName}</p>

            <div className='mt-4'>
              <p className='text-gray-400 line-through'>MRP: ₹{activeVariant?.mrp}</p>
              <div className="text-green-600 text-xl font-medium mt-1 ml-2 md:ml-0">
                <span className="  rounded-full rounded flex items-center gap-1">
                  <Lottie className='h-6'
                    animationData={Offerlottie} loop={true} />

                  {discountPercent}% off
                </span>
              </div>

              <div className=' flex gap-10'>
                <p className='text-3xl font-bold text-amber-700'>₹{activeVariant?.sellingPrice}</p>

                <p className="text-green-600 text-sm font-medium mt-3 ml-2 md:ml-0">
                  <span className="bg-green-100 px-2 py-1 rounded">Save ₹{activeVariant?.mrp - activeVariant?.sellingPrice}</span>
                </p>

              </div>

              <p className='text-xs text-gray-500 mt-4'>(inclusive of all taxes)</p>
            </div>
          </div>

          <div className='flex items-center space-x-2 text-sm text-gray-600'>
            <span className='text-amber-500'>★★★★☆</span>
            <span>(150 Reviews)</span>
            <span className={`ml-4 px-3 py-1 rounded-full text-xs font-medium 
              ${activeVariant?.quantityInStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {activeVariant?.quantityInStock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Size/Weight Selection */}
          <div>
            <p className='font-semibold mb-2'>Select Size:</p>
            <div className='flex flex-wrap gap-3'>
              {product.variants.map((variant, index) => (
                <div
                  key={variant.variantId}
                  onClick={() => { setActiveVariant(variant); setActiveIndex(index); }}
                  className={`px-6 py-3 border rounded-md cursor-pointer transition-all
                    ${activeIndex === index ? "border-amber-600 bg-amber-50 shadow-md" : "border-gray-300 hover:border-amber-500"}`}>
                  <p className='font-bold'>{variant.sizeAttribute}</p>
                  <p className='text-sm text-gray-600'>₹{variant.sellingPrice}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='pt-4 border-t'>
            <button
              disabled={activeVariant?.quantityInStock <= 0} onClick={handleAddToCart}
              className='disabled:bg-gray-400 cursor-pointer w-full flex items-center justify-center px-6 py-4 bg-amber-600 text-white text-xl font-semibold rounded-lg shadow-xl hover:bg-amber-700 transition transform hover:scale-[1.01]'>
              <CiShoppingCart className='w-6 h-6 mr-3' />
              {activeVariant?.quantityInStock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>

      {/* Description & Reviews */}
      <hr className='mt-20' />
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 p-4'>


        <div className='border rounded-2xl overflow-hidden bg-white shadow-sm'>
          <div className='bg-gray-50 px-6 py-4 border-b'>
            <h2 className='text-xl font-bold text-gray-800 flex items-center gap-2 tracking-tight'>
              <FaBox className='text-amber-600' size={18} /> Detailed Information
            </h2>
          </div>

          <div className='p-6 space-y-8'>
            {descriptionSections && Object.entries(descriptionSections).map(([header, content], index) => (
              <div key={index} className="group">
                <h3 className='text-sm font-black text-gray-900 uppercase  mb-3 '>
                  {header}
                </h3>
                <div className='text-gray-700 leading-relaxed whitespace-pre-line pl-1 '>
                  {content}
                </div>
              </div>
            ))}

            {!descriptionSections && (
              <p className='text-gray-500 italic'>No details provided for this product.</p>
            )}
          </div>
        </div>

        <div className='border rounded-lg py-4 bg-white'>
          <h2 className='text-2xl font-bold mb-4 pl-5 text-amber-700 flex items-center'>
            <FiMessageSquare className='mr-2' /> Customer Reviews (3)
          </h2>


          <RatingsReviews />
        </div>
      </div>
    </div>
  );
};

export default FullDetailsItem;