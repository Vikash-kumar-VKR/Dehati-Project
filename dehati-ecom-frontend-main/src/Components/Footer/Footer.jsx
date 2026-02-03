import React from 'react';
import { AiOutlineYoutube } from "react-icons/ai";
import { FaRegCopyright } from "react-icons/fa6";
import { FaFacebookSquare, FaTwitterSquare, FaInstagram } from "react-icons/fa";
import { Link } from 'react-router-dom';
import footerlogo from '../assets/Imaige/fav_icon.png';
const Footer = () => {
    const indianStates = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Chhattisgarh", "Goa",
        "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
        "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
        "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
        "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
        "West Bengal"
    ];
const countries = [
    "India", "United States", "China", "Russia", "Brazil",
    "Australia", "Canada", "France", "Germany", "Japan",
    "United Kingdom", "Italy", "South Africa", "Mexico", "Argentina",
    "Spain", "Egypt", "Nigeria", "Indonesia", "Turkey",
    "Saudi Arabia", "Iran", "Pakistan", "Bangladesh", "Vietnam",
    "Thailand", "Philippines", "South Korea", "Ukraine", "Poland"
];


    return (
        <footer className="bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900 hidden md:block  text-white">

            <div className="max-w-7xl mx-auto p-3">

                <div className="flex flex-col md:flex-row justify-between m:items-center mb-12 border-b border-gray-700 pb-8 gap-6">

                    <Link to='/'><div className="flex cursor-pointer items-center md:items-start">
                        <img src={footerlogo} alt="Main Logo" className="w-42 mt-3 brightness-110 contrast-125 " />
                        <div className='mt-17 absolute md:ml-33 ml-33'>
                            <p className='text-7xl font-bold '>  देहाती   </p>
                            <p className='ml-3 mt-2'>देहाती खाया, 100 साल पाया</p>
                        </div>

                    </div>

                    </Link>
                    <div className="flex gap-4 justify-center items-center">
                        <SocialIcon icon={<AiOutlineYoutube size={30} className="w-13  h-15" />} />
                        <SocialIcon icon={<FaFacebookSquare size={26} className="w-10 h-10" />} />
                        <SocialIcon icon={<FaInstagram size={26} className="w-10 h-10" />} />
                        <SocialIcon icon={<FaTwitterSquare size={26} className="w-10 h-10" />} />
                    </div>
                </div>

                {/* Middle Section: Grid Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 mb-12">

                    {/* Column 1: Address */}
                    <div className="space-y-2">
                        <h3 className="text-orange-500 font-bold text-lg uppercase tracking-wider">Contact Us</h3>
                        <div className="text-sm leading-relaxed space-y-2">
                            <p className='text-xl'>Patliputra Colony,<br />Patna - 800013, Biha India</p>
                            <label>Phone : </label>           <span className="hover:text-orange-400 transition-colors cursor-pointer">+91-9473387603</span>
                            <div>  <label>Email : </label><span className="hover:text-orange-400 transition-colors cursor-pointer">care.dehati@gmail.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Our Story */}
                    <div className="space-y-4">
                        <h3 className="text-orange-500 font-bold text-lg uppercase tracking-wider">Our Story</h3>
                        <ul className="text-sm space-y-2" >
                            <FooterLink text="About Us" path='/about_us' />
                            <FooterLink text="200+ Quality Checks" path='quality_checks' />

                            <FooterLink text="FAQs" path="faqs" />
                            <FooterLink text="Know Your Food" path="know_your_food" />

                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div className="space-y-4">
                        <h3 className="text-orange-500 font-bold text-lg uppercase tracking-wider">Legal</h3>
                        <ul className="text-sm space-y-2">
                            <FooterLink text="Terms & Conditions" path='/terms_conditions' />
                            <FooterLink text="Cookie Policy" path="cookie_policy" />
                            <FooterLink text="Privacy Policy" path="privacy_policy" />
                        </ul>
                    </div>

                    {/* Column 4: Legal */}
                    <div className="space-y-4">
                        <h3 className="text-orange-500 font-bold text-lg uppercase tracking-wider">Enquiry type</h3>
                        <ul className="text-sm space-y-2">
                             <FooterLink text="Supplier Enquiry" path="supplier-enquiry" />
                            <FooterLink text="PUC Enquiry" path='puc-enquiry' />
                            <FooterLink text="Stockist Enquiry" path="stockist-enquiry" />                           
                            <FooterLink text="Franchise Enquiry" path="Franchise-Enquiry" />
                            <FooterLink text="Careers Enquiry" path="careers " />

                        </ul>
                    </div>

                    {/* Column 5: Availability */}
                    <div className="space-y-4">
                        <h3 className="text-orange-500 font-bold text-lg uppercase tracking-wider">Availability</h3>
                        <div className="text-sm space-y-2">
                            <p>Currently serving:</p>
                            <div className="flex flex-wrap gap-2 mb-3">
                                <span className="px-2 py-1 bg-gray-700 rounded text-xs text-white">Bihar</span>
                                <span className="px-2 py-1 bg-gray-700 rounded text-xs text-white">Uttar Pradesh</span>
                                <span className="px-2 py-1 bg-gray-700 rounded text-xs text-white">Jharkhand</span>
                                <span className="px-2 py-1 bg-gray-700 rounded text-xs text-white">West Bengal</span>
                            </div>

                            <div className="relative">
                                <label htmlFor="state" className="block text-xs mb-1 text-gray-400">Check delivery in other states:</label>
                                <select id="state" name="state"
                                    className="w-full bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 outline-none transition-all"                 >
                                    <option value="">Select State</option>
                                    {indianStates.map((state) => (
                                        <option key={state} value={state} className="">{state}</option>
                                    ))}
                                </select>
                            </div>

                             <div className="relative">
                                <label htmlFor="state" className="block text-xs mb-1 text-gray-400">Check delivery in other countries:</label>
                                <select id="state" name="state"
                                    className="w-full bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 outline-none transition-all"                 >
                                    <option value="">Select State</option>
                                    {countries.map((state) => (
                                        <option key={state} value={state} className="">{state}</option>
                                    ))}
                                </select>
                            </div>

                        </div>
                    </div>
                </div>


                {/* Bottom Section: Copyright */}
                <div className="border-t border-gray-700 py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm ">
                    <div className="flex items-center gap-2">
                        <img src={footerlogo} alt="Small Icon" className="w-10 h-10 mb-3  opacity-100" />

                        <FaRegCopyright className="w-3 h-4" />
                        <p> 2025 All rights reserved</p>
                    </div>

                    <p className="text-center md:text-right max-w-md">
                        Optimized for modern browsers (Chrome 80+, Safari 5.1+, Edge 81+)
                    </p>
                </div>
            </div>
        </footer>
    );
}
// Helper Components to keep code clean

const FooterLink = ({ text, path }) => (
    <li>
        <Link to={path} className="hover:text-orange-500 hover:translate-x-1 transition-all duration-300 inline-block"> {text} </Link>
    </li>
);

const SocialIcon = ({ icon, path }) => (
    <Link to={path} className="text-gray-400 hover:text-orange-500 hover:-translate-y-1 transition-all duration-300 transform">
        {icon}
    </Link>
);

export default Footer;