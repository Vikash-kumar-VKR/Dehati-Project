import React from 'react'
import { Routes, Route } from "react-router-dom";
import AdminSign from '../Admin/AdminSign'
import HomePage from '../HomePage';
import FullDetailsItem from '../FullDetailsItem';
import About_us from '../Footer/About_us';
import CookeiPolicy from '../Footer/CookiePolicy';
import PrivacyPolicy from '../Footer/PrivacyPolicy';
import QualityChecks from '../Footer/QualityChecks';
import TermsConditions from '../Footer/Terms&Conditions';
import Knowyourfood from '../Footer/Know_your_Food';
import Faqs from '../Footer/Faqs';
import Filter from '../Filter';
import Cart from '../CustomerAbout/Cart';
import Profile from '../user/Profile';
import UserAddressList from '../user/UserAddressList';
import Sidebar from '../Admin/Sidebar';
import UserLayout from '../layout/UserLayout';
import AdminLayout from '../layout/AdminLayout';
import Dashboard from '../Admin/dashboard';
import Orders from '../Admin/Orders';
import Customers from '../Admin/Customers';
import Categories from '../Admin/Categories';
import Analytics from '../Admin/Analytics';
import SiteSettings from '../Admin/SiteSettings';
import Products from '../Admin/Products';
import AddNewItems from '../Admin/AddNewItems';
import SignUp from '../user/SignUp';
import LoginUser from '../user/LoginUser';
import UserDetialsSign from '../user/UserDetialsSign';
import Forgetpassword from '../user/Forgetpassword';
import AdminProtectedRoute from './AdminProtectedRoute';
// import AdminProfileUpdate from '../Admin/AdminProfileUpdate';
import AdminProfile from '../Admin/AdminProfile';
import OrderList from '../user/OrderList';
import AddressAddbyOrder from '../user/AddressAddbyOrder';
import FranchiseEnquiry from '../webCode/FranchiseEnquiry';
import Careers from '../webCode/Careers';
import Supplier from '../webCode/Supplier';
import Stockist from '../webCode/Stockist';
import Puc from '../webCode/Puc';
import UpdateItem from '../Admin/UpdateItem';
//import AdminViewProfile from '../Admin/AdminViewProfile'
const Router = () => {
    return (
        <>

            <Routes>
                <Route element={<UserLayout />}>

                    <Route path='/' element={<HomePage />} />
                    <Route path='/sign_up' element={<SignUp />} />
                    <Route path='/Login_User' element={<LoginUser />} />
                    <Route path='/forget_password' element={<Forgetpassword />} />
                    <Route path='/user_details' element={<UserDetialsSign />} />
                    <Route path="/product/:id" element={<FullDetailsItem></FullDetailsItem>}></Route>
                    <Route path='/about_us' element={<About_us></About_us>}></Route>
                    <Route path='/cookie_policy' element={<CookeiPolicy></CookeiPolicy>}></Route>
                    <Route path='/privacy_policy' element={<PrivacyPolicy></PrivacyPolicy>}></Route>
                    <Route path='/quality_checks' element={<QualityChecks></QualityChecks>}></Route>
                    <Route path='/terms_conditions' element={<TermsConditions></TermsConditions>}></Route>
                    <Route path='/know_your_food' element={<Knowyourfood></Knowyourfood>}></Route>
                    <Route path='/faqs' element={<Faqs></Faqs>}></Route>
                    <Route path='filter' element={<Filter />} />
                    <Route path='/customer_cart' element={<Cart />} />
                    <Route path='/profile' element={<Profile />} />
                    <Route path='/myorders' element={<OrderList />} />
                    <Route path='/add_address_order' element={<AddressAddbyOrder />} />
                    <Route path='/Franchise-Enquiry' element={<FranchiseEnquiry />} />
                    <Route path='/careers' element={<Careers />} />
                    <Route path='/supplier-enquiry' element={<Supplier />} />
                    <Route path='/stockist-enquiry' element={<Stockist />} />
                    <Route path='/puc-enquiry' element={<Puc />} />


                </Route>


                <Route path='/admin' element={<AdminSign></AdminSign>} />
                <Route path='admin' element={<AdminLayout />}>

                    <Route path="dashboard" element={<AdminProtectedRoute><Dashboard /></AdminProtectedRoute>} />
                    <Route path="orders" element={<AdminProtectedRoute><Orders /></AdminProtectedRoute>} />
                    <Route path="customers" element={<AdminProtectedRoute><Customers /></AdminProtectedRoute>} />
                    <Route path="categories" element={<AdminProtectedRoute><Categories /></AdminProtectedRoute>} />
                    <Route path="analytics" element={<AdminProtectedRoute><Analytics /></AdminProtectedRoute>} />
                    <Route path="settings" element={<AdminProtectedRoute><SiteSettings /></AdminProtectedRoute>} />
                    <Route path="products" element={<AdminProtectedRoute><Products /></AdminProtectedRoute>} />
                    <Route path="products/add_new_items" element={<AdminProtectedRoute><AddNewItems /></AdminProtectedRoute>} />
                    <Route path='products/Show_All_Category' element={<AdminProtectedRoute><Categories /></AdminProtectedRoute>} />
                    <Route path='admin_profile' element={<AdminProtectedRoute><AdminProfile /></AdminProtectedRoute>} />
                    <Route path='products/update_item' element={<AdminProtectedRoute><UpdateItem /></AdminProtectedRoute>} />
                    {/* <Route path='AdminViewProfile' element={<AdminViewProfile/>}/> */}
                </Route>

                <Route path='*' element={<h1 className='text-center mt-20 text-3xl font-bold'>404! Page Not Found</h1>} />
 
            </Routes>




        </>
    );
}

export default Router;
 