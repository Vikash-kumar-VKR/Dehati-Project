import React, { useEffect, useState } from 'react';
import { Users, ShoppingBag, Package, TrendingUp, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../Context/AuthContext';
import api from '../../api/Oxios';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { token } = useAuth(); 

  const fetchDashboardData = async () => {
    if (!token) {
      console.error("No authentication token available");
      setLoading(false);
      return null;
    }

    const authHeaders = {
      'accept': '*/*',
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

 const publicHeaders = {
      'accept': '*/*',
      'Content-Type': 'application/json',
    };

    try {
      const [usersRes, ordersRes, productsRes] = await Promise.all([
        api.get('/api/admin/users/all', {
          params: {
            page: 0,
            size: 10,
            sortDir: 'desc',
            sortBy: 'createTime',
          },
          headers: authHeaders,
        }),
        api.get('/api/admin/orders', {
          params: {
            page: 0,
            size: 10,
            sortDir: 'desc',
            sortBy: 'orderDate',
          },
          headers: authHeaders,
        }),
        api.get('/api/public/catalog/get-all-products', {
          params: {
            page: 0,
            size: 12,
            sortBy: 'createTime',
            sortDir: 'desc',
          },
          // No Authorization header for public endpoint
          headers: publicHeaders,
        }),
      ]);

      return {
        users: usersRes.data,
        orders: ordersRes.data,
        products: productsRes.data,
      };
    } catch (error) {
      console.error("Dashboard API Error:", error);
      if (error.response) {
        console.error("Status:", error.response.status);
        console.error("Data:", error.response.data);
      }
      return null;
    }
  };

  useEffect(() => {
    if (token) {
      fetchDashboardData().then(res => {
        if (res) {
          setData(res);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [token]); 

  if (loading) return <div className="flex h-screen items-center justify-center">Loading Analytics...</div>;
  if (!data) return <div className="flex h-screen items-center justify-center text-red-500">Error loading data. Check console for details.</div>;

  const orderStats = [
    { name: 'Delivered', value: data.orders.responseBody.orders.filter(o => o.status === 'DELIVERED').length },
    { name: 'Cancelled', value: data.orders.responseBody.orders.filter(o => o.status === 'CANCELLED').length },
    { name: 'Returned', value: data.orders.responseBody.orders.filter(o => o.status === 'RETURNED').length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans mb-20 text-slate-900">
      {/* Header */}
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dehati Admin Overview</h1>
          <p className="text-slate-500">Welcome back, Admin. Here is what's happening today.</p>
        </div>
        <div className="text-sm font-medium bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
          Last Updated: {new Date().toLocaleDateString()}
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard title="Total Users" value={data.users.responseBody.totalElements} icon={<Users size={20}/>} color="bg-blue-500" />
        <StatCard title="Total Orders" value={data.orders.responseBody.totalElements} icon={<ShoppingBag size={20}/>} color="bg-emerald-500" />
        <StatCard title="Catalog Size" value={data.products.responseBody.totalElements} icon={<Package size={20}/>} color="bg-indigo-500" />
        <StatCard title="Revenue (Recent 10 Orders)" value={`₹${data.orders.responseBody.orders.reduce((acc, curr) => acc + curr.totalAmount, 0).toFixed(2)}`} icon={<TrendingUp size={20}/>} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6">Order Status Breakdown</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alert Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Inventory Alerts</h3>
            <AlertTriangle className="text-amber-500" size={20} />
          </div>
          <div className="space-y-4">
            {data.products.responseBody.content.slice(0, 5).map(product => (
              <div key={product.productId} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm font-medium truncate max-w-[150px]">{product.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full font-bold ${ (product.variants?.[0]?.quantityInStock ?? 0) < 100 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  {product.variants?.[0]?.quantityInStock ?? 'N/A'} in stock
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-semibold">Recent Transactions</h3>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Order ID</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Customer</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.orders.responseBody.orders.slice(0, 5).map(order => (
              <tr key={order.orderId} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 text-sm font-medium">#{order.orderId}</td>
                <td className="p-4">
                  <div className="text-sm font-medium">{order.customerName}</div>
                  <div className="text-xs text-slate-400">{order.customerEmail}</div>
                </td>
                <td className="p-4 text-sm font-semibold text-slate-700">₹{order.totalAmount}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
    <div className={`${color} p-3 rounded-lg text-white`}>{icon}</div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{title}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const getStatusColor = (status) => {
  switch (status) {
    case 'DELIVERED': return 'bg-emerald-100 text-emerald-700';
    case 'CANCELLED': return 'bg-red-100 text-red-700';
    case 'RETURNED': return 'bg-amber-100 text-amber-700';
    default: return 'bg-blue-100 text-blue-700';
  }
};

export default Dashboard;