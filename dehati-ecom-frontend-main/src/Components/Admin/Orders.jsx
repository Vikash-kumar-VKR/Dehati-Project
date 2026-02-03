import React, { useEffect, useState } from "react";
import api from "../../api/Oxios";
import { FaSpinner, FaBoxOpen } from "react-icons/fa";
import { useAuth } from "../Context/AuthContext";
import toast from "react-hot-toast";
import { MdOutlineEdit } from "react-icons/md";
import { Link } from "react-router-dom";
import useInfiniteScroll from "../../hooks/useInfiniteScroll";

const OrderList = () => {
  const { token } = useAuth();
  const [searchText, setSearchText] = useState("");
  const [status, setStatus] = useState("ALL");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [adminComment, setAdminComment] = useState("");

  const isSearching = searchText.trim().length > 0;
  const isFiltering = status !== "ALL";
  const isNormalMode = !isSearching && !isFiltering;


  useInfiniteScroll({
    isLoading: loading,
    hasMore: page + 1 < totalPages,
    isDisabled: !isNormalMode, // 🔥 key line
    onLoadMore: () => setPage(prev => prev + 1),
  });



  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/admin/orders", {
        params: {
          page,
          size: isNormalMode ? 10 : 1000,
          sortDir: "desc",
          sortBy: "orderDate",
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data?.status === 200) {
        let data = res.data.responseBody.orders || [];


        if (isSearching) {
          const q = searchText.toLowerCase();
          data = data.filter(o =>
            o.orderId.toString().includes(q) ||
            o.customerName?.toLowerCase().includes(q) ||
            o.customerEmail?.toLowerCase().includes(q)
          );
        }

        // 🏷️ status filter
        if (isFiltering) {
          data = data.filter(o => o.status === status);
        }


        if (isNormalMode && page > 0) {
          setOrders(prev => [...prev, ...data]);
        } else {
          setOrders(data);
        }

        setTotalPages(res.data.responseBody.totalPages || 1);
      }
    } catch {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    setOrders([]);
    setPage(0);
  }, [searchText, status]);

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [page, token, searchText, status]);


  const updateOrderStatus = async () => {
    if (!newStatus) {
      toast.error("Please select status", { className: "big-toast" });
      return;
    }

    if (newStatus === selectedOrder.status) {
    toast.error("Please change status", { className: "big-toast" });
    return;
  }
    try {
      const res = await api.put(
        `/api/admin/${selectedOrder.orderId}/update-status`,
        null,
        {
          params: {
            status: newStatus,
            comment: adminComment,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.status === 202) {
        toast.success("Order status updated", { className: "big-toast" });
        setIsModalOpen(false);
        fetchOrders();
      }
    } catch (err) {
      toast.error("Failed to update status", { className: "big-toast" });
    }
  };


  const statusColor = (status) => {
    switch (status) {
      case "PLACED":
        return "bg-blue-100 text-blue-700";
      case "CONFIRMED":
        return "bg-indigo-100 text-indigo-700";
      case "SHIPPED":
        return "bg-yellow-100 text-yellow-700";
      case "DELIVERED":
        return "bg-green-100 text-green-700";
      case "RETURNED":
        return "bg-orange-100 text-orange-700";
      case "CANCELLED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };


  return (
    <div className="p-6 bg-gray-50 min-h-screen mb-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          📦 Order Management ({orders.length})
        </h1>
        <button onClick={fetchOrders}
          className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-amber-700 transition"
        >
          Refresh List
        </button>
      </div>


      <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col md:flex-row gap-4">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search Order / Customer "
          value={searchText}
          onChange={(e) => {
            setPage(0);
            setSearchText(e.target.value);
          }}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
        />

        {/* STATUS FILTER */}
        <select
          value={status}
          onChange={(e) => {
            setPage(0);
            setStatus(e.target.value);
          }}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
        >
          <option value="ALL">All Status</option>
          <option value="PLACED">Placed</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="SHIPPED">Shipped</option>
          <option value="DELIVERED">Delivered</option>
          <option value="RETURNED">Returned</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

      </div>


      {loading ? (
        <div className="flex justify-center items-center h-60">
          <FaSpinner className="animate-spin text-4xl text-amber-600" />
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-60 text-gray-500">
          <FaBoxOpen className="text-5xl mb-2" />
          No orders found
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-md border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-800 text-white text-left">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>

                    <th className="p-4">Total Amount</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Items</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {orders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-amber-50/40 transition">
                      <td className="p-4 font-semibold text-gray-700">#{order.orderId}</td>
                      <td className="p-4">
                        <p className="font-semibold text-gray-900">{order.customerName}</p>
                        <p className="text-xs text-gray-500">{order.customerEmail}</p>
                      </td>

                      <td className="p-4 font-bold text-green-700">₹{order.totalAmount}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-gray-600">
                        {new Date(order.orderDate).toLocaleString('en-IN')}
                      </td>
                      <td className="p-4">
                        <ul className="text-xs space-y-1">
                          {order.items.map((item, idx) => (
                            <li key={idx} className="bg-gray-100 rounded px-2 py-1 border border-gray-200">
                              <span className="font-medium">{item.productName} -</span> | {item.size} × {item.quantity} ={(item.priceAtPurchase * item.quantity)}
                            </li>
                          ))}
                        </ul>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            setNewStatus(order.status);

                            setIsModalOpen(true);
                            setAdminComment(order.adminComment || "");
                          }}
                          className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-full transition"
                        >
                          <MdOutlineEdit className="text-xl" />
                        </button>

                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PAGINATION: Sirf tab dikhega jab orders bohot zyada honge */}



          {loading && page > 0 && (
            <div className="flex justify-center py-6">
              <FaSpinner className="animate-spin text-amber-600 text-2xl" />
            </div>
          )}





        </>
      )}


      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">

            <h2 className="text-xl font-bold mb-4">
              Update Order #{selectedOrder?.orderId}
            </h2>

            {/* STATUS */}
            <label className="block text-sm font-semibold mb-1">Order Status</label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full mb-4 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600"
            >
              <option value="PLACED">PLACED</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="RETURNED">RETURNED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>

            {/* COMMENT */}
            <label className="block text-sm font-semibold mb-1">Admin Comment</label>
            <textarea
              value={adminComment}
              onChange={(e) => setAdminComment(e.target.value)}
              placeholder="Optional comment"
              rows={3}
              className="w-full mb-4 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-600"
            />

            {/* ACTIONS */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={updateOrderStatus}
                className="px-4 py-2 rounded-lg bg-amber-600 text-white hover:bg-amber-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};








export default OrderList;