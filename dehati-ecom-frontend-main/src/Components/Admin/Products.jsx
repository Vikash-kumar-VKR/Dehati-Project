import React, { useContext, useEffect, useState, useCallback } from 'react';
import { HiSearch, HiPlus, HiTrash } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import api from "../../api/Oxios";
import toast from 'react-hot-toast';
import { MyContext } from '../Context/Context'; 
import { MdOutlineEdit } from "react-icons/md";
import Lottie from "lottie-react"; 

import loadingAnimation from "../../assets/lottie/loader.json";

const Products = () => {
  const { isLoading, setIsLoading } = useContext(MyContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState(['all']);
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const handleDelete = async (productId) => {
    const savedToken = localStorage.getItem('userToken');
    if (!savedToken) {
      alert("Token nahi mila!");
      return;
    }
    if (window.confirm("Are you sure?")) {
      try {
        const res = await api.delete(`/api/admin/delete-product/${productId}`, {
          headers: {
            'Authorization': `Bearer ${savedToken}`,
            'accept': '*/*'
          }
        });
        if (res.status === 202 || res.data.status === 202) {
          setProducts(prev => prev.filter(p => p.productId !== productId));
          toast.success("Deleted Successfully!");
        }
      } catch (error) { 
        toast.error("Delete failed!");
      }
    }
  };

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await api.get('/api/public/catalog/get-all-categories');
        if (res.data.status === 200) {
          const names = res.data.responseBody.map(c => c.name);
          setCategories(['all', ...names]);
        }
      } catch (e) { console.error("Category Error", e); }
    };
    fetchCats();
  }, []);

  const [debouncedSearch, setDebouncedSearch] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 600);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setProducts([]);
    setCurrentPage(0);
    setHasMore(true);
    loadMore(0, debouncedSearch, true);
  }, [debouncedSearch]);

  const loadMore = useCallback(async (pageToLoad, keyword, isNew) => {
    if (isLoading || (!hasMore && !isNew)) return;
    setIsLoading(true);
    try {
      const isServerSearching = keyword.length > 0;
      const url = isServerSearching ? '/api/public/catalog/search' : '/api/public/catalog/get-all-products';
      const params = {
        page: pageToLoad,
        size: 12,
        sortBy: isServerSearching ? 'sellingPrice' : 'createTime',
        sortDir: isServerSearching ? 'asc' : 'desc',
      };
      if (isServerSearching) params.keyword = keyword;

      const res = await api.get(url, { params });
      if (res.data.status === 200) {
        const body = res.data.responseBody; 
        const newProducts = body.content || [];
        setProducts(prev => isNew ? newProducts : [...prev, ...newProducts]);
        setTotalPages(body.totalPages);
        setCurrentPage(pageToLoad + 1);
        if (pageToLoad + 1 >= body.totalPages) setHasMore(false);
      }
    } catch (error) {
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, hasMore]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop + 100 >= document.documentElement.offsetHeight) {
        if (hasMore && !isLoading) {
          loadMore(currentPage, debouncedSearch, false);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMore, currentPage, hasMore, isLoading, debouncedSearch]);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.categoryName === selectedCategory);




  return (
    <div className="p-6 w-full bg-gray-100 min-h-screen mb-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Products Management</h1>
          <div className="flex gap-3">
            <Link to='Show_All_Category'>
              <div className='bg-amber-700 p-3 rounded-lg cursor-pointer text-white hover:bg-amber-800 transition'>Category Management</div>
            </Link>
            <Link to="add_new_items">
              <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition">
                <HiPlus className="text-xl" /> Add New Product
              </button>
            </Link>
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <HiSearch className="absolute left-3 top-3 text-gray-400 text-xl" />
            <input
              type="text"
              placeholder="Search products by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-lg shadow overflow-hidden">

          {/* 1. Jab Pehli Baar Search ho raha ho (Full Screen Loader inside Table) */}
          {isLoading && products.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-20">
              <div className="w-48 h-48">
                  <Lottie
                    animationData={loadingAnimation}
                    loop={true}
                />
              </div>
             
            </div>  
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left px-6 py-4 font-medium text-gray-700">Product Name</th>
                      <th className="text-left px-6 py-4 font-medium text-gray-700">Category</th>
                      <th className="text-left px-6 py-4 font-medium text-gray-700">Update Item</th>
                      <th className="text-left px-6 py-4 font-medium text-gray-700">Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product, idx) => (
                      <tr
                        key={`${product.productId}-${idx}`}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="px-6 py-4 font-semibold">{product.name}</td>
                        <td className="px-6 py-4 text-gray-600">{product.categoryName}</td>
                        <td className="px-6 py-4">
                          <Link
                            to="update_item"
                            state={{ productId: product.productId }}
                          >
                            <button className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-full transition">
                              <MdOutlineEdit className="text-xl" />
                            </button>
                          </Link>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleDelete(product.productId)}
                            className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-full transition"
                          >
                            <HiTrash className="text-xl" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 2. No Results Found Condition */}
              {!isLoading && filteredProducts.length === 0 && (
                <div className="p-20 text-center">
                  <p className="text-gray-500 text-lg font-medium">
                    Koi product nahi mila! 🔍
                  </p>
                </div>
              )}

              {/* 3. Bottom Loader (Infinite Scroll ke liye) */}
              {isLoading && products.length > 0 && (
                <div className="flex flex-col items-center justify-center p-6 border-t bg-gray-50">
                  <div className="w-20 h-20">
                    <Lottie
                      animationData={loadingAnimation}
                      loop={true}
                    />
                  </div>
                  <p className="text-amber-700 text-sm font-bold">
                    Loading more...
                  </p>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>

  );
};

export default Products;