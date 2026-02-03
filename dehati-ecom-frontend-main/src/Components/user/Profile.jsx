import React, { useEffect, useState } from 'react'
import { FaAngleRight } from "react-icons/fa6";
import { IoBagHandleSharp, IoLocation } from "react-icons/io5";
import { FaHandsHelping } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { FcAbout } from "react-icons/fc";
import { TbAirConditioning } from "react-icons/tb";
import { Link, useNavigate } from 'react-router-dom';
import OrderList from './OrderList';
import UserAboutUpdata from './UserAboutUpdata';
import UserAddress from './UserAddressList';
import About_us from '../Footer/About_us';
import TermsConditions from '../Footer/Terms&Conditions';
import PrivacyPolicy from '../Footer/PrivacyPolicy';
import { useAuth } from '../Context/AuthContext';
import ChangePasswordbyToken from './ChangePasswordbyToken';
import profiledefault from '../assets/Imaige/logo4.png';

// IMPORTANT: API import zaroori hai
import api from "../../api/Oxios"; 

const Profile = () => {
  const [activeSection, setActiveSection] = useState("orders");
  const { user, setUser, token, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const handleClick = () => {
    if (user) {
      logout();
      navigate("/Login_User");
    } else {
      navigate("/Login_User");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/Login_User");
  };

  useEffect(() => {
    const fetchFreshProfile = async () => {
      try {
        setIsLoading(true);
        const activeToken = token || localStorage.getItem("userToken");
        
        if (!activeToken) {
          navigate("/Login_User");
          return;
        }

        // Direct Backend Call
        const res = await api.get("api/auth/my-account", {
          headers: { Authorization: `Bearer ${activeToken}`, },
        });

        if (res.data && res.data.responseBody) {
          setUser(res.data.responseBody); 
          localStorage.setItem("user", JSON.stringify(res.data.responseBody));
        }
      } catch (err) {
        console.error("Backend fetch failed", err);
        if (err.response?.status === 401) handleLogout();
      } finally {
        setIsLoading(false);
      }
    };

    fetchFreshProfile();
  }, [token]);


  return (
  <div className='bg-gray-100 min-h-screen pb-10'>
    {/* Main Container: Column on mobile, Row on Desktop */}
    <div className='flex flex-col md:flex-row justify-center gap-4 px-4 md:px-10 lg:px-20'>
      
      {/* LEFT SIDEBAR: Full width on mobile, 1/4 on desktop */}
      <div className='mt-6 md:my-10 bg-white rounded-lg w-full md:w-2/6 shadow-md h-fit'>
        <div className='flex p-4 items-center gap-4 border-b md:border-none'>
          <img 
            src={user?.profilePhotoPath ? user.profilePhotoPath : profiledefault} 
            alt="Profile" 
            className="h-16 w-16 md:h-24 md:w-24 rounded-full object-cover border" 
            onError={(e) => { e.target.src = profiledefault }} 
          />
          <div> 
            <p className='text-lg md:text-2xl font-bold capitalize truncate'> {user?.fullName || "Hello User"} </p>
            <p className='text-md md:text-xl text-gray-600'> {user?.phoneNumber || "No Number"}</p>
            <p 
              className='text-blue-600 text-sm md:text-xl font-medium mt-1 hover:underline cursor-pointer' 
              onClick={() => setActiveSection("EditProfile")}
            >
              Edit Profile
            </p>
          </div>
        </div>

        {/* Navigation Links - Scrollable horizontally on very small screens if needed, 
            but usually stacked is better for Profile menus */}
        <div className='flex flex-col'>
          {[
            { id: "orders", label: "My Orders", icon: <IoBagHandleSharp className='mr-3 text-blue-700' /> },
            { id: "address", label: "Manage Address", icon: <IoLocation className='mr-3 text-blue-700' /> },
            { id: "about", label: "About", icon: <FcAbout className='mr-3 text-blue-700' /> },
            { id: "terms", label: "Terms & Conditions", icon: <TbAirConditioning className='mr-3 text-blue-700' /> },
            { id: "privacy", label: "Privacy Policy", icon: <MdOutlinePrivacyTip className='mr-3 text-blue-700' /> },
            { id: "help", label: "Change Password", icon: <FaHandsHelping className='mr-3 text-blue-700' /> },
          ].map((item) => (
            <div 
              key={item.id}
              onClick={() => setActiveSection(item.id)} 
              className={`text-base md:text-lg cursor-pointer hover:bg-orange-50 transition-colors flex justify-between items-center border-t border-gray-100 p-4 md:p-5 ${activeSection === item.id ? 'bg-orange-100 border-r-4 border-r-orange-500' : ''}`}
            >
              <p className='flex items-center'>{item.icon}{item.label}</p>
              <FaAngleRight className="text-gray-400" />
            </div>
          ))}

          <div onClick={handleClick} className='text-base md:text-lg hover:bg-red-50 cursor-pointer flex justify-between items-center border-t border-gray-100 p-4 md:p-5'>
            <p className='flex items-center'><IoIosLogOut className='mr-3 text-red-700' />Logout</p> 
            <FaAngleRight className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* RIGHT CONTENT AREA: Full width on mobile, 2/4 or 3/4 on desktop */}
      <div className='w-full md:w-3/5 lg:w-3/4 md:my-10 rounded-lg bg-white p-4 md:p-6 shadow-md border'>
        {/* Mobile Header: Shows which section is active */}
        <h2 className='text-xl font-bold mb-4 md:hidden text-orange-600 border-b pb-2'>
          {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
        </h2>

        {activeSection === "orders" && <OrderList />}
        {activeSection === "address" && <UserAddress onClose={() => setActiveSection("")} />}
        {activeSection === "about" && <About_us />}
        {activeSection === "terms" && <TermsConditions />}
        {activeSection === "privacy" && <PrivacyPolicy />}
        {activeSection === "help" && <ChangePasswordbyToken />}
        {activeSection === "EditProfile" && <UserAboutUpdata />}
      </div>

    </div>
  </div>
);
}

export default Profile;