import React, { useState, useEffect } from 'react';
import AdminViewProfile from './AdminViewProfile';
import EditProfile from './EditProfile';
import ChangePassword from './ChangePassword';
import api from '../../api/Oxios';
import { useAuth } from '../Context/AuthContext';
import profiledefault from '../assets/Imaige/logo4.png'
import dehatibg3 from '../assets/Imaige/dehatibg3.png'
import Lottie from "lottie-react";
const AdminProfile = () => {
  const [activeTab, setActiveTab] = useState('view');
  const { user, setUser, token } = useAuth(); 

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const activeToken = token || localStorage.getItem("userToken");
        if (!activeToken) return;

        const res = await api.get("api/auth/my-account", {
          headers: {
            Authorization: `Bearer ${activeToken}`,
          },
        });

        const userData = res.data?.responseBody || res.data;
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
      } catch (err) {
        console.error("Profile fetch failed", err);
      }
    };

    if (!user) {
      fetchProfile();
    }
  }, [token, user, setUser]);
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading profile...
      </div>
    ); 
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full py-12 mb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}


          <div className=" h-48 w-full bg-gradient-to-r from-amber-500 to-amber-700 flex items-center justify-center overflow-hidden
          w-full relative bg-cover bg-center  "
          style={{ backgroundImage: `url(${dehatibg3})` }}
          >
           

            
          </div>

          {/* Profile Info */}
          <div className="relative px-6 pb-6">

            <div className="flex items-center gap-6 -mt-16">

              <img src={user?.profilePhotoPath || profiledefault} alt="Profile"
                className="h-32 w-32 rounded-full border-4 border-white shadow-lg object-cover bg-white" />
            </div>
          </div>
          <div className="border-b px-6">
            <nav className="flex gap-8 ">
              <TabButton active={activeTab === 'view'} onClick={() => setActiveTab('view')} label="Overview" />
              <TabButton active={activeTab === 'edit'} onClick={() => setActiveTab('edit')} label="Edit Profile" />
              <TabButton active={activeTab === 'password'} onClick={() => setActiveTab('password')} label="Password" />
            </nav>
          </div>

          {/* Content */}
          <div className="p-6 min-h-[300px] ">
            {activeTab === 'view' && <AdminViewProfile />}
            {activeTab === 'edit' && <EditProfile />}
            {activeTab === 'password' && <ChangePassword />}
          </div>
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, label }) => (
  <button onClick={onClick} type='button' className={`py-4 border-b-2 cursor-pointer font-medium ${active ? "border-indigo-500 text-indigo-600" : "border-transparent text-gray-500"}`} >
    {label}
  </button>
);

export default AdminProfile;
