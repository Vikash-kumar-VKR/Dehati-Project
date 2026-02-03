import React, { useState,useContext } from "react";
import api from "../../api/Oxios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import {
  Languages,
  CheckCircle, Phone,
  Mail, MapPin,
  FileText,
  User, Home, Briefcase, ChevronRight,
  Shield, TrendingUp,
  Clock, DollarSign, Globe,
  Award, Headphones,
  Truck, ArrowRight, Building, Check,
  Users,
  Target
} from 'lucide-react';


const DehatiStockistPortal = () => {
  const [language, setLanguage] = useState("en");
  const [activeSection, setActiveSection] = useState("agreement");
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    address: "",
    email: "",
    edu: "",
    skills: "",
    profession: "",
    hobbies: "",
    property: "",
    size: "",
    loc: "",
    neighbor: "",
    helper: "",
    prevExp: "",
    prevFran: "",
    ref: ""
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const content = {
    en: {
      langBtn: "हिंदी में देखें",
      title: "DEHATI Stockist Portal",
      subtitle: "Join India's Leading Rural E-commerce Network",
      agreementTitle: "Franchise Agreement Terms",
      agreementSubtitle: "Understanding Your Partnership Framework",
      // YOUR EXACT TEXT
      agreementBody: `DEHATI e-commerce franchise agreement is a legally binding contract that outlines the terms and conditions for a franchisee to operate an online business using a franchisor's established brand, trademarks, and business systems. These terms cover specific areas of the business relationship, from financial obligations to online operational standards.`,
      points: [
        { t: "Grant of Rights and Territory", d: "The agreement specifies the right granted to the franchisee to use the brand name and business model, and the geographic area (territory) where they may operate, including rules around online sales and exclusivity." },
        { t: "Term and Renewal", d: "The duration of the agreement (2 years) and the conditions under which it can be renewed or extended are clearly defined." },
        { t: "Fees and Payments", d: "This section details all financial obligations, including initial franchise fees, ongoing royalties (typically a percentage of gross sales), and contributions to advertising or marketing funds." },
        { t: "Operational and Quality Control", d: "The franchisee must adhere to the franchisor's established operating standards and guidelines to ensure brand consistency. This includes everything from product quality to the look and layout of the e-commerce website." },
        { t: "Intellectual Property (IP) Usage", d: "The agreement outlines the limited rights the franchisee has to use the franchisor's trademarks, logos, and proprietary information, and strictly prohibits their misuse." },
        { t: "Training and Support", d: "The franchisor's responsibility to provide initial training and ongoing support (e.g., technical assistance, marketing help) to the franchisee is specified." },
        { t: "E-commerce and Online Trading", d: "Specific clauses govern the online aspects of the business, such as data protection compliance (e.g., IT Act), which party is liable for online transactions, and handling customer complaints for online purchases." },
        { t: "Shipping, Delivery, and Returns", d: "Policies regarding order fulfillment, shipping times, delivery partners, and the handling of returns, refunds, and warranties are explicitly stated to manage customer expectations." },
        { t: "Limitation of Liability", d: "A crucial clause that helps protect the franchisor from lawsuits by clarifying the extent of their responsibility for issues arising from the use of the website or products." },
        { t: "Termination and Exit", d: "The conditions under which either party can terminate the agreement are detailed, including breach of contract provisions, notice periods, and post-termination obligations (e.g., ceasing use of the brand)." },
        { t: "Dispute Resolution and Governing Law", d: "Procedures for resolving conflicts, such as mediation or arbitration, and the jurisdiction whose laws will govern the agreement are established to provide legal certainty." }
      ],
      formTitle: "Franchise Application Form",
      formSubtitle: "Start Your Entrepreneurial Journey with DEHATI",
      sections: {
        personal: "Personal Details",
        background: "Background Details",
        property: "Property Details",
        other: "Other Details",
        refs: "References"
      },
      labels: {
        name: "Full Name",
        address: "Complete Address",
        contact: "Contact Numbers",
        email: "Email ID",
        edu: "Education Qualification",
        skills: "Skills & Expertise",
        profession: "Current Profession / Business",
        hobbies: "Hobbies & Interests",
        property: "Property: Owned / Rented / Leased",
        size: "Size (in sq. ft.)",
        loc: "Location / Address",
        neighbor: "Neighborhood Brands (if any)",
        helper: "Will anybody else help you in this business?",
        prevExp: "Previous experience in similar business",
        prevFran: "Previous experience in franchising",
        ref: "References (Name, Contact, Relationship)"
      },
      benefits: [
        { icon: <TrendingUp />, title: "Proven Business Model", desc: "Join a successful rural e-commerce network" },
        { icon: <Shield />, title: "Brand Recognition", desc: "Leverage established DEHATI brand trust" },
        { icon: <Globe />, title: "Digital Platform", desc: "Complete e-commerce setup & training" },
        { icon: <Award />, title: "Exclusive Territory", desc: "Protected operational area" },
        { icon: <Headphones />, title: "24/7 Support", desc: "Continuous operational support" },
        { icon: <Truck />, title: "Logistics Network", desc: "Established delivery ecosystem" }
      ],
      steps: [
        { number: "01", title: "Submit Application", desc: "Fill the form below" },
        { number: "02", title: "Document Verification", desc: "Submit required documents" },
        { number: "03", title: "Final Approval", desc: "Agreement & payment" },
        { number: "04", title: "Launch & Training", desc: "Setup & go live" }
      ],
      disclaimer: "Franchise Fee: ₹20,000 (Twenty Thousand) • Valid for 2 years from commencement",
      submit: "Submit Application",
      submitted: "Application Submitted!",
      submitMsg: "Our team will contact you within 24-48 hours.",
      phone: "+91-9473387603",
      email: "care.dehati@gmail.com",
      address: "Patliputra Colony, Patna, Bihar",
      ctaText: "Become a DEHATI Partner Today!"
    },
    hi: {
      langBtn: "View in English",
      title: "देहाती (DEHATI) स्टॉकिस्ट पोर्टल",
      subtitle: "भारत के अग्रणी ग्रामीण ई-कॉमर्स नेटवर्क से जुड़ें",
      agreementTitle: "फ्रेंचाइजी समझौता शर्तें",
      agreementSubtitle: "आपके साझेदारी ढांचे को समझना",
      agreementBody: `देहाती (DEHATI) ई-कॉमर्स फ्रेंचाइजी समझौता एक कानूनी रूप से बाध्यकारी अनुबंध है जो फ्रेंचाइजी के लिए फ्रैंचाइज़र के स्थापित ब्रांड, ट्रेडमार्क और व्यावसायिक प्रणालियों का उपयोग करके ऑनलाइन व्यवसाय संचालित करने के नियमों और शर्तों को रेखांकित करता है। ये शर्तें वित्तीय दायित्वों से लेकर ऑनलाइन परिचालन मानकों तक, व्यावसायिक संबंधों के विशिष्ट क्षेत्रों को कवर करती हैं।`,
      points: [
        { t: "अधिकारों का अनुदान और क्षेत्र", d: "समझौता फ्रेंचाइजी को ब्रांड नाम और बिजनेस मॉडल का उपयोग करने के लिए दिए गए अधिकार और भौगोलिक क्षेत्र (क्षेत्र) को निर्दिष्ट करता है जहां वे काम कर सकते हैं, जिसमें ऑनलाइन बिक्री और विशिष्टता के नियम शामिल हैं।" },
        { t: "अवधि और नवीनीकरण", d: "समझौते की अवधि (2 वर्ष) और वे शर्तें जिनके तहत इसे नवीनीकृत या विस्तारित किया जा सकता है, स्पष्ट रूप से परिभाषित हैं।" },
        { t: "शुल्क और भुगतान", d: "यह खंड प्रारंभिक फ्रेंचाइजी शुल्क, चल रही रॉयल्टी (आमतौर पर सकल बिक्री का एक प्रतिशत), और विज्ञापन या मार्केटिंग फंड में योगदान सहित सभी वित्तीय दायित्वों का विवरण देता है।" },
        { t: "परिचालन और गुणवत्ता नियंत्रण", d: "ब्रांड की निरंतरता सुनिश्चित करने के लिए फ्रेंचाइजी को फ्रैंचाइज़र के स्थापित परिचालन मानकों और दिशानिर्देशों का पालन करना चाहिए। इसमें उत्पाद की गुणवत्ता से लेकर ई-कॉमर्स वेबसाइट के लुक और लेआउट तक सब कुछ शामिल है।" },
        { t: "बौद्धिक संपदा (IP) उपयोग", d: "समझौता उन सीमित अधिकारों को रेखांकित करता है जो फ्रेंचाइजी के पास फ्रैंचाइज़र के ट्रेडमार्क, लोगो और मालिकाना जानकारी का उपयोग करने के लिए हैं, और उनके दुरुपयोग को सख्ती से रोकता है।" },
        { t: "प्रशिक्षण और सहायता", d: "फ्रेंचाइजी को प्रारंभिक प्रशिक्षण और निरंतर सहायता (जैसे, तकनीकी सहायता, विपणन सहायता) प्रदान करने की फ्रैंचाइज़र की जिम्मेदारी निर्दिष्ट है।" },
        { t: "ई-कॉमर्स और ऑनलाइन ट्रेडिंग", d: "विशिष्ट खंड व्यवसाय के ऑनलाइन पहलुओं को नियंत्रित करते हैं, जैसे डेटा सुरक्षा अनुपालन (जैसे, आईटी अधिनियम), कौन सा पक्ष ऑनलाइन लेनदेन के लिए उत्तरदायी है, और ऑनलाइन खरीद के लिए ग्राहकों की शिकायतों को संभालना।" },
        { t: "शिपिंग, डिलीवरी और रिटर्न", d: "ऑर्डर पूर्ति, शिपिंग समय, डिलीवरी पार्टनर और रिटर्न, रिफंड और वारंटी को संभालने के संबंध में नीतियां स्पष्ट रूप से ग्राहकों की अपेक्षाओं को प्रबंधित करने के लिए बताई गई हैं।" },
        { t: "देयता की सीमा", d: "एक महत्वपूर्ण खंड जो वेबसाइट या उत्पादों के उपयोग से उत्पन्न होने वाले मुद्दों के लिए उनकी जिम्मेदारी की सीमा को स्पष्ट करके फ्रैंचाइज़र को मुकदमों से बचाने में मदद करता है।" },
        { t: "समाप्ति और निकास", d: "वे शर्तें जिनके तहत कोई भी पक्ष समझौते को समाप्त कर सकता है, विस्तृत हैं, जिसमें अनुबंध के उल्लंघन के प्रावधान, नोटिस अवधि और समाप्ति के बाद के दायित्व (जैसे, ब्रांड का उपयोग बंद करना) शामिल हैं।" },
        { t: "विवाद समाधान और शासी कानून", d: "विवादों को सुलझाने की प्रक्रियाएं, जैसे कि मध्यस्थता या सुलह, और वह अधिकार क्षेत्र जिसके कानून समझौते को नियंत्रित करेंगे, कानूनी निश्चितता प्रदान करने के लिए स्थापित किए गए हैं।" }
      ],
      formTitle: "फ्रेंचाइजी आवेदन फॉर्म",
      formSubtitle: "देहाती के साथ अपनी उद्यमशीलता यात्रा शुरू करें",
      sections: {
        personal: "व्यक्तिगत विवरण",
        background: "पृष्ठभूमि विवरण",
        property: "संपत्ति विवरण",
        other: "अन्य विवरण",
        refs: "संदर्भ"
      },
      labels: {
        name: "पूरा नाम",
        address: "संपूर्ण पता",
        contact: "संपर्क नंबर",
        email: "ईमेल आईडी",
        edu: "शैक्षिक योग्यता",
        skills: "कौशल और विशेषज्ञता",
        profession: "वर्तमान पेशा / व्यवसाय",
        hobbies: "शौक और रुचियां",
        property: "संपत्ति: स्वामित्व / किराए पर / लीज पर",
        size: "आकार (वर्ग फुट में)",
        loc: "स्थान / पता",
        neighbor: "आस-पास के ब्रांड (यदि कोई हो)",
        helper: "क्या इस व्यवसाय में कोई और आपकी मदद करेगा?",
        prevExp: "समान व्यवसाय में पिछला अनुभव",
        prevFran: "फ्रेंचाइजी में पिछला अनुभव",
        ref: "संदर्भ (नाम, संपर्क, संबंध)"
      },
      benefits: [
        { icon: <TrendingUp />, title: "सिद्ध बिजनेस मॉडल", desc: "सफल ग्रामीण ई-कॉमर्स नेटवर्क से जुड़ें" },
        { icon: <Shield />, title: "ब्रांड पहचान", desc: "स्थापित देहाती ब्रांड विश्वास का लाभ उठाएं" },
        { icon: <Globe />, title: "डिजिटल प्लेटफॉर्म", desc: "पूर्ण ई-कॉमर्स सेटअप और प्रशिक्षण" },
        { icon: <Award />, title: "विशेष क्षेत्र", desc: "संरक्षित परिचालन क्षेत्र" },
        { icon: <Headphones />, title: "24/7 सहायता", desc: "निरंतर परिचालन सहायता" },
        { icon: <Truck />, title: "लॉजिस्टिक्स नेटवर्क", desc: "स्थापित डिलीवरी पारिस्थितिकी तंत्र" }
      ],
      steps: [
        { number: "01", title: "आवेदन जमा करें", desc: "नीचे फॉर्म भरें" },
        { number: "02", title: "दस्तावेज़ सत्यापन", desc: "आवश्यक दस्तावेज़ जमा करें" },
        { number: "03", title: "अंतिम स्वीकृति", desc: "समझौता और भुगतान" },
        { number: "04", title: "लॉन्च और प्रशिक्षण", desc: "सेटअप और लाइव" }
      ],
      disclaimer: "फ्रेंचाइजी शुल्क: ₹20,000 (बीस हजार) • शुरुआत से 2 वर्ष के लिए वैध",
      submit: "आवेदन जमा करें",
      submitted: "आवेदन जमा हो गया!",
      submitMsg: "हमारी टीम आपसे 24-48 घंटों के भीतर संपर्क करेगी।",
      phone: "+91-9473387603",
      email: "care.dehati@gmail.com",
      address: "पाटलिपुत्र कॉलोनी, पटना, बिहार",
      ctaText: "आज ही देहाती पार्टनर बनें!"
    }
  };

  const t = content[language];
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();
    setIsLoading(true);
  const payload = {
  name: formData.name,
  contactNumber: formData.contact,
  address: formData.address,
  email: formData.email,
  education: formData.edu,
  skills: formData.skills,
  currentProfession: formData.profession,
  hobbies: formData.hobbies,
  propertyType: formData.property,
  size: formData.size,
  location: formData.loc,
  neighborhoodBrands: formData.neighbor,
  helperName: formData.helper,
  prevExpSimilar: formData.prevExp,
  prevExpFranchising: formData.prevFran,
  references: formData.ref
};



    try {
      const response = await api.post("/api/public/catalog/submit-franchise-enquiry",
        payload,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      console.log(response.data);

      if (response.status === 200) {
        toast.success(response.data.message, { className: "big-toast" });
         setIsSubmitted(true);
        navigate('/')
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Something went wrong. Please try again.";
      toast.error(errorMsg, { className: "big-toast" });

    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 text-slate-900 font-sans">



      {/* Language Toggle */}
      <div className="flex justify-end mb-6 top-30 fixed right-10 z-40">
        <div className="flex bg-white rounded-full p-1 shadow-lg">
          <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'en'
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
            : 'text-gray-600 hover:text-blue-600'}`} onClick={() => setLanguage('en')}
          >
            🇬🇧 English
          </button>
          <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'hi'
            ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
            : 'text-gray-600 hover:text-amber-600  '}`}
            onClick={() => setLanguage('hi')}  > 🇮🇳 हिंदी
          </button>
        </div>
      </div>


      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Hero Section */}
        {activeSection === "agreement" && (
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Partner with <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">DEHATI</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Join India's fastest growing rural e-commerce network with proven business model and complete support
              <button onClick={() => setActiveSection("form")}
                className={`px-4 py-2 rounded-lg font-medium text-amber-500  cursor-pointer transition ${activeSection === "form" ? ' text-amber-500' : 'text-slate-700 hover:text-amber-500'}`}
              > Apply Now
              </button>

            </p>
          </div>
        )}

        {/* Benefits Grid */}
        {activeSection === "agreement" && (
          <div className="mb-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {t.benefits.map((benefit, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-green-700">
                      {benefit.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.desc}</p>
                </div>
              ))}
            </div>

            {/* Process Steps */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center mb-8">Simple 4-Step Process</h3>
              <div className="grid md:grid-cols-4 gap-4">
                {t.steps.map((step, i) => (
                  <div key={i} className="relative">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 text-center">
                      <div className="bg-gradient-to-r from-amber-500 to-amber-700 w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mx-auto mb-4">
                        {step.number}
                      </div>
                      <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                      <p className="text-sm text-slate-600">{step.desc}</p>
                    </div>
                    {i < t.steps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                        <ChevronRight className="text-green-400" size={24} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Agreement Section */}
          {activeSection === "agreement" ? (
            <div className="lg:w-2/3">
              <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-amber-700 p-8">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="text-white" size={32} />
                    <h2 className="text-3xl font-bold text-white">{t.agreementTitle}</h2>
                  </div>
                  <p className="text-green-100 text-lg">{t.agreementSubtitle}</p>
                </div>

                <div className="p-8">
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg mb-8">
                    <p className="text-lg text-slate-700 leading-relaxed">
                      {t.agreementBody}
                    </p>
                  </div>

                  <div className="space-y-6">
                    {t.points.map((point, i) => (
                      <div key={i} className="group">
                        <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-green-50 transition-all">
                          <div className="flex-shrink-0 mt-1">
                            <div className="bg-gradient-to-r from-green-500 to-blue-500 w-8 h-8 rounded-full flex items-center justify-center">
                              <span className="text-white font-bold text-sm">{i + 1}</span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                              <Target size={18} className="text-green-600" />
                              {point.t}
                            </h3>
                            <p className="text-slate-600 leading-relaxed pl-6">
                              {point.d}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-8 text-center">
                <button
                  onClick={() => setActiveSection("form")}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-700 text-white px-8 py-4 rounded-xl font-bold text-xl hover:shadow-2xl transition-all hover:-translate-y-1 shadow-lg"
                >
                  Start Application Process
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ) : (
            /* Form Section */
            <div className="w-full">
              {isSubmitted ? (
                <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
                  <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="text-green-600" size={48} />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-4">{t.submitted}</h2>
                  <p className="text-xl text-slate-600 mb-8 max-w-md mx-auto">{t.submitMsg}</p>
                  <div className="flex justify-center space-x-4">
                    <button onClick={() => {
                      setIsSubmitted(false); setFormData({
                        name: "", contact: "", address: "", email: "", edu: "", skills: "",
                        profession: "", hobbies: "", property: "", size: "", loc: "", neighbor: "",
                        helper: "", prevExp: "", prevFran: "", ref: ""
                      });
                    }}
                      className="px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg font-bold hover:bg-green-50 transition"
                    >
                      New Application
                    </button>
                    <button
                      onClick={() => setActiveSection("agreement")}
                      className="px-6 py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition"
                    >
                      Back to Agreement
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-500 to-amber-700 p-8 text-white">
                    <h2 className="text-3xl font-bold text-center mb-2">{t.formTitle}</h2>
                    <p className="text-center text-green-100">{t.formSubtitle}</p>
                  </div>

                  <form onSubmit={handleSubmit} className="p-8 space-y-12">

                    {/* Personal Details */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-green-100 p-3 rounded-lg">
                          <User className="text-green-700" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.sections.personal}</h3>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <InputGroup label={t.labels.name} name="name" required  value={formData.name} onChange={handleInputChange}
                        />
                        <InputGroup label={t.labels.contact} name="contact" pattern="[0-9]*" inputMode="numeric" maxLength={10} required value={formData.contact} onChange={handleInputChange} />
                        <div className="md:col-span-2">
                          <InputGroup label={t.labels.address} isArea required  name="address" value={formData.address}
                            onChange={handleInputChange}
                          />
                        </div>
                        <InputGroup label={t.labels.email} required type="email" name="email" value={formData.email}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    {/* Background Details */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <Briefcase className="text-blue-700" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.sections.background}</h3>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <InputGroup
                          label={t.labels.edu}
                          name="edu"
                          value={formData.edu}
                          onChange={handleInputChange}
                        />
                        <InputGroup
                          label={t.labels.skills}
                          name="skills"
                          value={formData.skills}
                          onChange={handleInputChange}
                        />
                        <InputGroup
                          label={t.labels.profession}
                          name="profession"
                          value={formData.profession}
                          onChange={handleInputChange}
                        />
                        <InputGroup
                          label={t.labels.hobbies}
                          name="hobbies"
                          value={formData.hobbies}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    {/* Property Details */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-purple-100 p-3 rounded-lg">
                          <Home className="text-purple-700" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.sections.property}</h3>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <InputGroup   label={t.labels.property}
                          name="property"   value={formData.property}
                          onChange={handleInputChange}
                        />
                        <InputGroup
                          label={t.labels.size}   name="size"
                          value={formData.size}
                          onChange={handleInputChange}
                        />
                        <div className="md:col-span-2">
                          <InputGroup
                            label={t.labels.loc}
                            isArea   name="loc" value={formData.loc}
                            onChange={handleInputChange}
                          />
                        </div>
                        <InputGroup
                          label={t.labels.neighbor}
                          name="neighbor"
                          value={formData.neighbor}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    {/* Other Details */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-orange-100 p-3 rounded-lg">
                          <Users className="text-orange-700" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.sections.other}</h3>
                      </div>
                      <div className="space-y-6">
                        <InputGroup
                          label={t.labels.helper}
                          name="helper"
                          value={formData.helper}
                          onChange={handleInputChange}
                        />
                        <InputGroup
                          label={t.labels.prevExp} isArea name="prevExp"  value={formData.prevExp}
                          onChange={handleInputChange}
                        />
                        <InputGroup label={t.labels.prevFran}isArea  name="prevFran"
                          value={formData.prevFran}
                          onChange={handleInputChange}
                        />
                        <InputGroup
                          label={t.labels.ref}
                          isArea
                          name="ref"
                          value={formData.ref}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    {/* Disclaimer and Submit */}
                    <div className="pt-8 border-t border-slate-100">
                      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 p-6 rounded-2xl mb-8">
                        <div className="flex items-center gap-3 mb-2">
                          <DollarSign className="text-orange-600" size={24} />
                          <Clock className="text-orange-600" size={24} />
                        </div>
                        <p className="text-orange-900 font-bold text-xl text-center">
                          {t.disclaimer}
                        </p>
                      </div>

                      <button type="submit"
                        className={`w-full  text-white py-5 rounded-xl font-bold text-xl hover:shadow-2xl transition-all shadow-lg hover:-translate-y-1 flex items-center justify-center gap-3
                          ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 cursor-pointer to-orange-600 hover:brightness-110'}`}
                      >
                        <CheckCircle size={24} />   {isLoading ? "Submitting..." : t.submit}                      
                      </button>

                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="space-y-6 sticky top-24">

              {/* Quick Info Card */}
              <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-6 rounded-3xl shadow-2xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle size={20} />
                  Why Choose DEHATI?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={18} className="text-green-400 mt-1 flex-shrink-0" />
                    <span>2,500+ Successful Franchisees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={18} className="text-green-400 mt-1 flex-shrink-0" />
                    <span>₹50L - ₹2Cr Annual Revenue Potential</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={18} className="text-green-400 mt-1 flex-shrink-0" />
                    <span>Complete Digital Infrastructure</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={18} className="text-green-400 mt-1 flex-shrink-0" />
                    <span>30-Day ROI Guarantee</span>
                  </li>
                </ul>
              </div>

              {/* Contact Card */}
              <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Need Help?</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Phone className="text-blue-700" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Call us at</p>
                      <p className="font-bold text-slate-900">{t.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Mail className="text-green-700" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Email us at</p>
                      <p className="font-bold text-slate-900">{t.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <div className="bg-purple-100 p-2 rounded-lg mt-1">
                      <MapPin className="text-purple-700" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Visit us at</p>
                      <p className="font-bold text-slate-900">{t.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Application Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Form Submission</span>
                    <span className="text-green-600 font-bold">Day 1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Document Verification</span>
                    <span className="text-blue-600 font-bold">Day 2-3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Final Approval</span>
                    <span className="text-purple-600 font-bold">Day 4</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Business Launch</span>
                    <span className="text-orange-600 font-bold">Day 7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>


    </div>
  );
};

// Enhanced Input Component
const InputGroup = ({ label, isArea = false, type = "text",required = false, name, value, onChange,...rest }) => (
  <div className="space-y-2">
    <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
      
    {label} {required && <span className="text-red-500">*</span>}
    </label>
    {isArea ? (
      <textarea name={name} value={value} onChange={onChange}  required={required} {...rest}
        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all min-h-[100px] hover:bg-white"
        placeholder={`Enter ${label.toLowerCase()}...`}
      />
    ) : (
      <input type={type} name={name}  value={value} onChange={onChange} required={required}  {...rest}
        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all hover:bg-white"
        placeholder={`Enter ${label.toLowerCase()}...`}
      />
    )}
  </div>
);

export default DehatiStockistPortal;