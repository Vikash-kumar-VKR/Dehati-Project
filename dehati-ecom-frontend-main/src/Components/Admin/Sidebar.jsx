
import { Link, Navigate, NavLink } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { IoMdContact } from "react-icons/io";
import { FaTachometerAlt, FaUsers, FaBox, FaShoppingCart, FaSignOutAlt, FaChartBar, FaWrench } from 'react-icons/fa';
import { useAuth } from '../Context/AuthContext'
import { useEffect } from 'react';
import api from '../../api/Oxios';   // ✅ IMPORTANT
import defaultprofilimage from '../assets/Imaige/logo4.png'



const Sidebar = () => {

    const navigate = useNavigate();


    const { user, setUser, logout, token } = useAuth();
    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-3 my-2  rounded-lg  transition-colors duration-200
    ${isActive ? 'bg-amber-600  font-semibold shadow-md ' : 'text-gray-300  hover:bg-gray-700 hover:text-white'}`;

    const handleClick = () => {
        if (user) {
            logout();
            navigate("/admin");
        } else {
            navigate("/admin");
        }
    };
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

    return (

        <>

            <div className="h-screen w-70 bg-gray-800 text-white flex flex-col shadow-xl sticky top-0  flex-shrink-0">
                <div className="p-4 flex justify-center items-center gap-4">
                    <img src={user?.profilePhotoPath || defaultprofilimage} alt="" className='border border-amber-600 h-25 w-25 rounded-full' />
                    <div>
                        <h2 className=" font-extrabold text-amber-600 text-4xl">देहाती</h2>
                        <p className="text-xs  mt-1">देहाती खाया, 100 साल पाया</p>
                        <p className='text-xl font-bold mt-2'>{user?.fullName}</p>

                    </div>

                </div>
                <hr className='mb-3' />

                <nav className="flex-1 px-4   overflow-y-auto">

                    <NavLink to="dashboard" className={linkClass}  >
                        <FaTachometerAlt className="text-lg" /> Dashboard
                    </NavLink>


                    <NavLink to="products" className={linkClass}>
                        <FaBox className="text-lg" /> Products Management
                    </NavLink>



                    <NavLink to="orders" className={linkClass}>
                        <FaShoppingCart className="text-lg" /> Orders Management
                    </NavLink>
                    <NavLink to="customers" className={linkClass}>
                        <FaUsers className="text-lg" /> Customers Management
                    </NavLink>




                    <NavLink to="admin_profile" onClick={() => {
                       
                    }} className={linkClass}>
                        <IoMdContact className='text-xl' /> Admin Profile
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <button onClick={handleClick} className="flex items-center justify-center gap-3 px-3 py-3 w-full rounded-lg text-sm bg-red-600 hover:bg-red-700 transition-colors duration-200 text-white font-medium">
                        <FaSignOutAlt className="text-lg" />   {user ? "Logout" : "Login"}
                    </button>
                </div>
              
                

            </div>
            



        </>

    );
};

export default Sidebar;