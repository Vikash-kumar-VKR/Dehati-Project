import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Package, XCircle, Check, Truck, Home, RotateCcw, Loader2, Search, Filter } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../Context/AuthContext';
import api from '../../api/Oxios';
import confirmRemove from '../../utils/confirmToast';

const API_BASE_URL = 'http://192.168.1.3:8090/api/customer';

const OrderList = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');




  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get(`api/customer/my-orders`, {
        params: { page: 0, size: 50, sortDir: 'desc' },
        headers: { 'Authorization': `Bearer ${token}`, 'accept': '*/*' }
      });

      if (response.data && !response.data.isError) {
        setOrders(response.data.responseBody.orders);
      } else {
        setError(response.data.message || 'Failed to load orders');
      }
    } catch (err) {
      setError('Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  // --- Search and Filter Logic ---
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = order.orderId.toString().includes(searchQuery);
      const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const cancelOrder = async (orderId) => {
    try {
      setCancellingId(orderId);
      const response = await api.put(`api/customer/${orderId}/cancel`, {}, {
        headers: { 'Authorization': `Bearer ${token}`, 'accept': '*/*' }
      });
      if (!response.data.isError) {
        toast.success("Order Cancelled Successfully!", { className: "big-toast" });
        fetchOrders();
      } else {
        toast.error(response.data.message, { className: "big-toast" });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error connecting to server', { className: "big-toast" });
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  const getStatusColor = (status) => {
    switch (status) {
      case 'PLACED': return 'bg-green-600';
      case 'CANCELLED': return 'bg-red-600';
      case 'SHIPPED': return 'bg-blue-600';
      case 'DELIVERED': return 'bg-purple-600';
      case 'RETURNED': return 'bg-orange-600';
      default: return 'bg-gray-600';
    }
  };

  // Tracking Component remains the same as your design
  const OrderTracking = ({ status }) => {
    let steps = [
      { label: 'Order Placed', icon: Package, key: 'PLACED' },
      { label: 'Confirmed', icon: Check, key: 'CONFIRMED' },
      { label: 'Shipped', icon: Truck, key: 'SHIPPED' },
      { label: 'Delivered', icon: Home, key: 'DELIVERED' }
    ];

    if (status === 'CANCELLED') {
      steps = [{ label: 'Order Placed', icon: Package, key: 'PLACED' }, { label: 'Cancelled', icon: XCircle, key: 'CANCELLED' }];
    } else if (status === 'RETURNED') {
      steps.push({ label: 'Returned', icon: RotateCcw, key: 'RETURNED' });
    }

    let activeIndex = status === 'PLACED' ? 0 : status === 'SHIPPED' ? 2 : status === 'DELIVERED' ? 3 : status === 'RETURNED' ? 4 : 1;

    return (
      <div className="py-2 px-4 h-full">
        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 text-center md:text-left">
          Tracking
        </h4>

        <div className="relative">
          {/* Connector Line: डेस्कटॉप पर खड़ी, मोबाइल पर लेटी हुई */}
          <div className="absolute 
      left-4 top-2 bottom-2 w-0.5 bg-gray-200 
      md:block hidden">
          </div>

          <div className="absolute 
      top-4 left-4 right-4 h-0.5 bg-gray-200 
      md:hidden block">
          </div>

          {/* Steps Container: मोबाइल पर row, डेस्कटॉप पर column */}
          <div className="flex flex-row md:flex-col justify-between md:justify-start md:space-y-8 relative z-10">
            {steps.map((step, index) => (
              <div key={step.label} className="flex flex-col md:flex-row items-center md:items-center">

                {/* Icon Circle */}
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300 ${index <= activeIndex
                  ? 'bg-green-100 border-green-600 text-green-600'
                  : 'bg-white border-gray-300 text-gray-300'
                  }`}>
                  <step.icon size={14} />
                </div>

  
                <div className="mt-2 md:mt-0 md:ml-4 text-center md:text-left">
                  <p className={`text-[10px] md:text-sm font-medium ${index <= activeIndex ? 'text-green-700' : 'text-gray-500'
                    }`}>
                    {step.label}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  if (loading && orders.length === 0) return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <Toaster position="top-center" />
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-amber-700 text-center mb-10">My Orders</h1>

        {/* --- Search and Filter Bar --- */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by Order ID..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-500" />
            <select
              className="border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-amber-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Orders</option>
              <option value="PLACED">Placed</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="RETURNED">Returned</option>
            </select>
          </div>
        </div>

        {/* --- Orders List --- */}
        <div className="space-y-8">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div key={order.orderId} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-amber-600 to-orange-600  text-white p-2 md:p-6">
                  <div className="flex  md:flex-row justify-between items-center">
                    <div>
                      <p className="text-lg font-semibold">Order ID: #{order.orderId}</p>
                      <p className="text-sm opacity-90 mt-1">Placed on: {formatDate(order.orderDate)}</p>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                      <p className="text-3xl font-bold">₹{order.totalAmount}</p>
                      <span className={`inline-block mt-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/5 p-2 border-r border-gray-100  bg-gray-50/50">
                    <OrderTracking status={order.status} />
                  </div>
                  <div className="lg:w-4/5 p-6">
                    <h3 className="text-xl font-semibold text-gray-800 md:mb-4">Order Items</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {order.items.map((item, idx) => (
                        <div key={`${order.orderId}-item-${idx}`} className="flex items-center space-x-4 bg-gray-50 rounded-xl p-4">
                          <img src={item.imageUrl} alt={item.productName} className="w-20 h-20 object-cover rounded-lg" />
                          <div>
                            <p className="font-medium">{item.productName}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity} | {item.size}</p>
                            <p className="font-bold text-amber-700">₹{item.priceAtPurchase}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 px-6 py-4 border-t flex flex-col md:flex-row md:justify-between md:items-center gap-3">

                  {order.adminComment && (
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-700">Admin Comment:</p>
                      <p className="text-sm text-gray-600 mt-1">{order.adminComment}</p>
                    </div>
                  )}

                  {!['DELIVERED', 'CANCELLED', 'RETURNED'].includes(order.status) && (
                    <button onClick={() =>
                      confirmRemove(
                        () => cancelOrder(order.orderId),
                        "Are you sure you want to cancel this order?"
                      )


                    }
                      disabled={cancellingId === order.orderId}
                      className="px-8 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 disabled:opacity-60 transition shadow-md flex items-center gap-2"
                    >

                      {cancellingId === order.orderId ? (
                        <>
                          <Loader2 className="animate-spin h-5 w-5" />
                          Cancelling...
                        </>
                      ) : (
                        'Cancel Order'
                      )}
                    </button>
                  )}

                </div>

              </div>
            ))
          ) : (
            <div className="text-center py-20 text-gray-500">No orders found matching your criteria.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderList;