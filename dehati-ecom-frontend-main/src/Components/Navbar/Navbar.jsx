import React, { useContext, useEffect, useRef, useState } from "react";
import logo_nav from "../assets/Imaige/fav_icon.png";
import shopping_cart from "../assets/Imaige/shopping-cart.png";
import usericon from "../assets/Imaige/user.png";
import { IoCallOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { useNavigate, useLocation } from "react-router-dom";

import { FaBars } from "react-icons/fa";
import SidebarContent from "./SideBar";
import { MyContext } from "../Context/Context";

import { useSelector } from "react-redux";
import { useAuth } from '../Context/AuthContext'
const Navbar = () => {
  const [inputValue, setInputValue] = useState("");
  const { setSearchText, fetchProducts } = useContext(MyContext);
  const [sidebar, setSidebar] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false);


  useEffect(() => {
    setInputValue("");
    setSearchText("");

  }, [location.pathname]);


  const [text] = useTypewriter({
    words: ['"आटा"', '"चावल"', '"Toffee"', '"Dal"'],

    loop: 0,
    typeSpeed: 120,
    deleteSpeed: 60,
    delaySpeed: 1000,
  });

  const cartItems = useSelector(state => state.cart.items);
  const profileRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleClick = () => {
    setProfileOpen(false);
    if (user) {
      logout();
      navigate("/Login_User");
    } else {

      navigate("/Login_User");
    }
  };

  const handleSidebarOpen = () => {
    setSidebar(true);
  };





  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);
    setInputValue(value);

    fetchProducts(value, true);
  };
  return ( 
    <>

      <div className="border-b sticky top-0 border-gray-300 h-20 flex items-center justify-between px-6 lg:px-16 w-full bg-white shadow-sm z-50">

        <Link to='/'>
          <div className="flex items-center gap-2">
            <img src={logo_nav} alt="" className="h-16  " />
            <label className="text-4xl font-bold text-amber-600 absolute ml-13 mt-4 ">देहाती</label>
          </div>
        </Link>

 
        <div className="hidden md:flex md:w-[28%] items-center relative">
          <CiSearch className="w-7 h-7 absolute left-3 text-gray-400" />
          <input onChange={handleSearch} type="text" value={inputValue} className="outline-none font-bold  border border-gray-400 p-2 rounded-lg w-full pl-12"
            placeholder={`Search by Product  ${text}`}
          />


        </div>


        <div className="flex items-center  lg:gap-10 lg:mr-10">


          <div className="hidden md:flex items-center gap-2 hover:text-blue-800 cursor-pointer">
            <div className="border rounded-full w-9 h-9 flex justify-center items-center">
              <IoCallOutline size={18} />
            </div>
            <div className="text-sm leading-tight">
              <p>Call us at</p> <p className="font-semibold">+91-9473387603</p>
            </div>
          </div>


          <Link to="/customer_cart">
            <div className=" w-20 cursor-pointer flex flex-col items-center  hover:scale-110 duration-300">
              <span className="bg-amber-600 rounded-full p-1 h-5 flex justify-center items-center absolute ml-9">{cartItems.length}</span>

              <img src={shopping_cart} alt="" className="w-6" />

              <span className="text-[11px] font-medium mt-1 uppercase tracking-wider text-gray-500 group-hover:text-amber-600">Cart</span>

            </div>
          </Link>



          <div className="relative mr-3" ref={profileRef} onMouseEnter={() => setProfileOpen(true)} onMouseLeave={() => setProfileOpen(false)}>
            <div onClick={() => setProfileOpen(!profileOpen)} className="flex flex-col items-center cursor-pointer group transition-transform  active:scale-95" >
              <img src={usericon} alt="user" className="w-6 h-6 object-contain" />
              <span className="text-[11px] font-medium mt-1 uppercase tracking-wider text-gray-500 group-hover:text-amber-600">

                {user?.fullName
                  ? <span>{user.fullName.split(" ")[0]}</span>
                  : <span>Profile</span>
                }

              </span>


            </div>




            <div className={`absolute top-full right-0 md:-right-30 mt-2 w-64 bg-white shadow-2xl rounded-2xl p-5 border border-gray-100 transition-all duration-300 origin-top-right ${profileOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800">
                  {user?.fullName ? <span>{user.fullName}</span>
                    : <span>Profile</span>
                  }

                </h3>
                <p className="text-xs text-gray-500 mt-1">Access your account & manage orders</p>
              </div>
              <button onClick={handleClick}
                className="bg-amber-600 hover:bg-amber-700 text-white cursor-pointer w-full py-3 rounded-xl font-bold transition-all shadow-md active:scale-[0.98]"
              >
                {user ? "Logout" : "Sign In / Register"}
              </button>


            </div>
          </div>


          <div ><FaBars className="w-7 h-7 cursor-pointer " onClick={handleSidebarOpen} /></div>

        </div>
      </div >




      {sidebar && (<SidebarContent onClose={() => setSidebar(false)} />)}
    </>
  );
};

export default Navbar;
