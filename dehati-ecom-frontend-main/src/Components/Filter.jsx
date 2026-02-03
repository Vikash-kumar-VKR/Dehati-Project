import React, { useContext, useEffect, useState, useCallback } from 'react';
import { MyContext } from './Context/Context';
import { Card } from './Cards/Card';
import { useNavigate } from 'react-router-dom';
import api from "../api/Oxios";
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import Lottie from "lottie-react";
import loadingAnimation from "../assets/lottie/loader.json";
const Filter = () => {
  const { selectedCategory, setSelectedCategory } = useContext(MyContext);

  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const navigate = useNavigate();

  const handleBack = () => {
    setSelectedCategory(null);
    navigate('/');
  };

  const fetchCategoryData = useCallback(async (page, isNew = false) => {
    if (!selectedCategory || isLoading || (!hasMore && !isNew)) return;

    setIsLoading(true);
    try {
      const res = await api.get(
        `/api/public/catalog/categories/${selectedCategory.categoryId}/products`,
        {
          params: {
            page,
            size: 12,
            sortBy: 'productId',
            sortDir: 'asc',
          },
        }
      );

      if (res.data.status === 200) {
        const body = res.data.responseBody;
        const newItems = body.content || [];

        setProducts(prev =>
          isNew ? newItems : [...prev, ...newItems]
        );

        setTotalPages(body.totalPages);
        setCurrentPage(page + 1);
        setHasMore(page + 1 < body.totalPages);
      }
    } catch (err) {
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, isLoading, hasMore]);

  // 🔁 Reset when category changes
  useEffect(() => {
    if (!selectedCategory) {
      navigate('/');
      return;
    }

    setProducts([]);
    setCurrentPage(0);
    setHasMore(true);
    fetchCategoryData(0, true);
  }, [selectedCategory]);

  // 🔥 Infinite Scroll
  useInfiniteScroll({
    isLoading,
    hasMore,
    isDisabled: false, // category page me hamesha ON
    onLoadMore: () => {
      fetchCategoryData(currentPage, false);
    },
  }); 
 
  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={handleBack}
        className="mb-6  hidden md:flex items-center gap-2 text-amber-700 font-semibold hover:underline"
      >
        ← Back to Home
      </button>

      <h1 className="text-3xl font-bold text-center text-amber-700 mb-8 uppercase">
        {selectedCategory?.name}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {products.map(item => (
          <Card      
            key={`filter-${item.productId}`}
            id={item.productId} 
                                    
            product={{
              product_name: item.name,
              weight: item.variants?.map(v => ({
                size: v.sizeAttribute,
                price: v.sellingPrice,
                mrp: v.mrp, 
              })) || [],  
              image: item.imageUrls?.[0] || "",

            }}
          />
        ))}
      </div>

      {isLoading && (
        <p className="text-center mt-6 text-amber-700 font-semibold">
         <Lottie
                  animationData={loadingAnimation}
                  loop={true}/>
        </p>
      )}
    </div>
  );
};

export default Filter;
