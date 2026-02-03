import React from "react";
import { CiSearch } from "react-icons/ci";
import { useState, useContext, useEffect } from "react";
import { IoCallOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom"; // useNavigate add kiya
import { useAuth } from "../Context/AuthContext";
import { MyContext } from "../Context/Context";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const SidebarContent = ({ onClose }) => {
  const [inputValue, setInputValue] = useState("");

  const { token } = useAuth();
  const navigate = useNavigate();
  const { setSearchText, fetchProducts } = useContext(MyContext);

  const handleProtectedClick = (e, path) => {
    e.preventDefault();
    onClose();

    if (!token) {

      navigate("/Login_User");
    } else {

      navigate(path);
    }
  };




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

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);
    setInputValue(value);

    fetchProducts(value, true);
  };

  return (
    /* Overlay */
    <div
      className="fixed inset-0 w-full h-screen bg-black/20 backdrop-blur-sm z-[100] flex justify-end"
      onClick={onClose}
    >


      <div
        className="relative w-[85%] sm:w-[400px] md:w-[350px] h-full bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100">
          <div className="relative">
            <input type="text" placeholder={`Search by Product  ${text}`} onChange={handleSearch} value={inputValue}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onClose(); e.target.blur();
                }
              }}
              className="w-full border border-gray-200 rounded-xl py-3 pl-4 pr-10 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition"
            />
            <CiSearch size={20}      className="absolute right-3 top-3.5 text-gray-400"  />
          </div>
        </div>



        {/* 📜 LINKS */}
        <div className="flex-grow overflow-y-auto p-4 space-y-1">
          <MobileLink text="My Profile" path="/profile" onClick={onClose} />
          <MobileLink text="My Orders" path="/myorders" onClick={(e) => handleProtectedClick(e, "/myorders")} />
          <MobileLink text="FAQs" path="/faqs" onClick={onClose} />
          <MobileLink
            text="Terms & Conditions"
            path="/terms_conditions"
            onClick={onClose}
          />
          <MobileLink
            text="Privacy Policy"
            path="/privacy_policy"
            onClick={onClose}
          />
          <MobileLink text="About देहाती" path="/about_us" onClick={onClose} />

          {/* 🔸 ENQUIRIES */}
          <div className="pt-5 mt-4 border-t border-gray-100">
            <p className=" font-black  uppercase tracking-widest px-4 mb-3">Enquiries</p>

            <EnquiryLink title="PUC Enquiry" path="/puc-enquiry" onClick={onClose} />
            <EnquiryLink title="Stockist Enquiry" path="/stockist-enquiry" onClick={onClose}
            />
            <EnquiryLink
              title="Supplier Enquiry"
              path="/supplier-enquiry"
              onClick={onClose}
            />
            <EnquiryLink
              title="Franchise Enquiry"
              path="/franchise-enquiry"
              onClick={onClose}
            />
            <EnquiryLink
              title="Careers Enquiry"
              path="/careers"
              onClick={onClose}
            />
          </div>
        </div>

        {/* 📞 FOOTER */}

        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-orange-100 shadow-sm">
          <div className="bg-orange-500 p-3 rounded-xl text-white shadow-lg">
            <IoCallOutline size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Support Line
            </p>
            <p className="font-black text-gray-800 text-lg">
              9829384757
            </p>
          </div>

        </div>
      </div>


    </div>
  );
};

/* 🔹 NORMAL MENU LINK */
const MobileLink = ({ text, path, onClick }) => {
  return (
    <NavLink to={path}
      onClick={onClick}
      className={({ isActive }) =>
        `block font-semibold text-base px-4 py-3 rounded-xl transition-all
        ${isActive
          ? "bg-orange-50 text-orange-600 border-l-4 border-orange-500"
          : "text-gray-600 hover:bg-gray-50 hover:text-orange-500 hover:pl-6"
        }`
      }
    >
      {text}
    </NavLink>
  );
};

/* 🔹 ENQUIRY LINK */
const EnquiryLink = ({ title, path, onClick }) => {
  return (
    <NavLink
      to={path}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center justify-between px-4 py-3 mt-1 rounded-xl font-semibold transition-all
        ${isActive
          ? "bg-amber-50 text-amber-700 border-l-4 border-amber-500"
          : "text-gray-500 hover:bg-gray-50 hover:text-orange-500 hover:pl-6"
        }`
      }
    >
      <div className="flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
        {title}
      </div>

      <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
        NEW
      </span>
    </NavLink>
  );
};

export default SidebarContent;
