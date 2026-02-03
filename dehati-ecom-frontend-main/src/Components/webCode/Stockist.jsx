import React, { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import careersImage from '../assets/Imaige/Supplierimage.jpg'
import api from "../../api/Oxios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


const Stockist = () => {
  const navigate = useNavigate();

  const [language, setLanguage] = useState('english');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contactNumbers: '',
    email: '',
    education: '',
    skills: '',
    currentProfession: '',
    hobbies: '',
    propertyType: '',
    propertySize: '',
    propertyLocation: '',
    neighborhoodBrands: '',
    assistance: '',
    experience: '',
    franchiseExperience: '',
    references: ''
  });

  const translations = {
    english: {
      // Header
      title: 'DEHATI E-commerce Stockist Portal',
      subTitle: 'Join Our Network & Grow Your Business',

      // Language Toggle
      languageLabel: 'Language',
      english: 'English',
      hindi: 'हिंदी',

      // Agreement Section
      agreementTitle: 'Stockist Agreement',
      agreementSubtitle: 'Legally Binding Terms & Conditions',
      overview: 'Overview',
      overviewText: 'DEHATI e-commerce stockist agreement is a legally binding contract that outlines the terms and conditions for a franchisee to operate an online business using a stockists established brand, trademarks, and business systems. These terms cover specific areas of the business relationship, from financial obligations to online operational standards.',

      // Key Terms
      keyTerms: 'Key Terms & Conditions',
      term1: "Grant of Rights and Territory",
      term1Desc: "The agreement specifies the right granted to the stockist to use the brand name and business model, and the geographic area (territory) where they may operate, including rules around online sales and exclusivity.",

      term2: "Term and Renewal",
      term2Desc: "The duration of the agreement (2 years) and the conditions under which it can be renewed or extended are clearly defined.",

      term3: "Fees and Payments",
      term3Desc: "This section details all financial obligations, including initial stockist fees, ongoing royalties (typically a percentage of gross sales), and contributions to advertising or marketing funds.",

      term4: "Operational and Quality Control",
      term4Desc: "The stockist must adhere to the stockist's established operating standards and guidelines to ensure brand consistency. This includes everything from product quality to the look and layout of the e-commerce website.",

      term5: "Intellectual Property (IP) Usage",
      term5Desc: "The agreement outlines the limited rights the stockist has to use the stockist's trademarks, logos, and proprietary information, and strictly prohibits their misuse.",

      term6: "Training and Support",
      term6Desc: "The stockist's responsibility to provide initial training and ongoing support (e.g., technical assistance, marketing help) to the stockist is specified.",

      term7: "E-commerce and Online Trading",
      term7Desc: "Specific clauses govern the online aspects of the business, such as data protection compliance (e.g., IT Act), which party is liable for online transactions, and handling customer complaints for online purchases.",

      term8: "Shipping, Delivery, and Returns",
      term8Desc: "Policies regarding order fulfillment, shipping times, delivery partners, and the handling of returns, refunds, and warranties are explicitly stated to manage customer expectations.",

      term9: "Limitation of Liability",
      term9Desc: "A crucial clause that helps protect the stockist from lawsuits by clarifying the extent of their responsibility for issues arising from the use of the website or products.",

      term10: "Termination and Exit",
      term10Desc: "The conditions under which either party can terminate the agreement are detailed, including breach of contract provisions, notice periods, and post-termination obligations (e.g., ceasing use of the brand).",

      term11: "Dispute Resolution and Governing Law",
      term11Desc: "Procedures for resolving conflicts, such as mediation or arbitration, and the jurisdiction whose laws will govern the agreement are established to provide legal certainty",

      // Fee Section
      feeTitle: 'Investment Details',
      feeAmount: 'Stockist Cost: ₹15,000 (Fifteen Thousand)',
      feeValidity: 'Valid for 2 years from date of start',

      // Form Section
      formTitle: 'Stockist Application Form',
      personalDetails: 'Personal Details',
      backgroundDetails: 'Background Details',


      // Form Labels
      name: 'Full Name',
      address: 'Complete Address',
      contactNumbers: 'Contact Numbers',
      email: 'Email ID',
      education: 'Education',
      skills: 'Skills',
      currentProfession: 'Current Profession / Business',
      hobbies: 'Hobbies',
      propertyType: 'Property Type',
      propertySize: 'Size (in sq ft)',
      propertyLocation: 'Location / Address',
      neighborhoodBrands: 'Neighborhood Brands',
      assistance: 'Will anyone else help in this business?',
      experience: 'Previous experience in similar business',
      franchiseExperience: 'Previous experience in franchising',
      references: 'References (Name & Contact)',

      // Options
      propertyOptions: ['Owned', 'Rented', 'Leased'],
      yesNoOptions: ['Yes', 'No'],

      // Buttons
      submit: 'Submit Application',
      reset: 'Reset Form',


      // Disclaimer
      disclaimer: 'By submitting this form, I acknowledge that I have read and agree to the terms and conditions of the DEHATI Stockist Agreement.'
    },

    hindi: {
      // Header
      title: 'देहाती ई-कॉमर्स स्टॉकिस्ट पोर्टल',
      subTitle: 'हमारे नेटवर्क से जुड़ें और अपना व्यवसाय बढ़ाएं',

      // Language Toggle
      languageLabel: 'भाषा',
      english: 'अंग्रेज़ी',
      hindi: 'हिंदी',

      // Agreement Section
      agreementTitle: 'स्टॉकिस्ट समझौता',
      agreementSubtitle: 'कानूनी रूप से बाध्यकारी नियम और शर्तें',
      overview: 'अवलोकन',
      overviewText: 'DEHATI ई-कॉमर्स स्टॉकिस्ट एग्रीमेंट एक कानूनी रूप से बाध्यकारी अनुबंध है, जो उन नियमों और शर्तों को निर्धारित करता है जिनके अंतर्गत कोई फ्रैंचाइज़ी, स्टॉकिस्ट के स्थापित ब्रांड, ट्रेडमार्क और व्यवसाय प्रणालियों का उपयोग करके ऑनलाइन व्यवसाय संचालित करता है। यह शर्तें व्यवसायिक संबंधों के विभिन्न पहलुओं को कवर करती हैं, जिनमें वित्तीय दायित्वों से लेकर ऑनलाइन संचालन मानकों तक शामिल हैं।',

      // Key Terms
      keyTerms: 'मुख्य नियम और शर्तें',
      term1: "अधिकारों और क्षेत्र की स्वीकृति",
      term1Desc: "यह समझौता स्टॉकिस्ट को ब्रांड नाम और व्यवसाय मॉडल के उपयोग का अधिकार प्रदान करता है, साथ ही उस भौगोलिक क्षेत्र (टेरिटरी) को परिभाषित करता है जहाँ वे संचालन कर सकते हैं, जिसमें ऑनलाइन बिक्री और विशिष्टता से जुड़े नियम शामिल हैं।",

      term2: "अवधि और नवीनीकरण",
      term2Desc: "समझौते की अवधि (2 वर्ष) और उसे नवीनीकृत या विस्तारित करने की शर्तें स्पष्ट रूप से परिभाषित की गई हैं।",

      term3: "शुल्क और भुगतान",
      term3Desc: "इस अनुभाग में सभी वित्तीय दायित्वों का विवरण दिया गया है, जिसमें प्रारंभिक स्टॉकिस्ट शुल्क, चालू रॉयल्टी (आमतौर पर सकल बिक्री का एक प्रतिशत), और विज्ञापन या मार्केटिंग फंड में योगदान शामिल है।",

      term4: "संचालन और गुणवत्ता नियंत्रण",
      term4Desc: "ब्रांड की एकरूपता सुनिश्चित करने के लिए स्टॉकिस्ट को निर्धारित संचालन मानकों और दिशानिर्देशों का पालन करना होगा। इसमें उत्पाद की गुणवत्ता से लेकर ई-कॉमर्स वेबसाइट के लुक और लेआउट तक सब कुछ शामिल है।",

      term5: "बौद्धिक संपदा (IP) का उपयोग",
      term5Desc: "यह समझौता स्टॉकिस्ट को ट्रेडमार्क, लोगो और स्वामित्व वाली जानकारी के उपयोग के लिए सीमित अधिकार प्रदान करता है और उनके दुरुपयोग पर सख्त प्रतिबंध लगाता है।",

      term6: "प्रशिक्षण और सहायता",
      term6Desc: "स्टॉकिस्ट को प्रारंभिक प्रशिक्षण और निरंतर सहायता (जैसे तकनीकी सहायता और मार्केटिंग सहायता) प्रदान करने की जिम्मेदारी निर्दिष्ट की गई है।",

      term7: "ई-कॉमर्स और ऑनलाइन व्यापार",
      term7Desc: "व्यवसाय के ऑनलाइन पहलुओं को नियंत्रित करने के लिए विशेष प्रावधान शामिल हैं, जैसे डेटा सुरक्षा अनुपालन (उदाहरण: आईटी अधिनियम), ऑनलाइन लेन-देन की जिम्मेदारी किसकी होगी, और ऑनलाइन खरीद से जुड़ी ग्राहक शिकायतों का निपटान।",

      term8: "शिपिंग, डिलीवरी और रिटर्न",
      term8Desc: "ऑर्डर पूर्ति, शिपिंग समय, डिलीवरी भागीदारों, और रिटर्न, रिफंड एवं वारंटी के प्रबंधन से संबंधित नीतियाँ स्पष्ट रूप से निर्धारित की गई हैं ताकि ग्राहकों की अपेक्षाओं का सही प्रबंधन किया जा सके।",

      term9: "दायित्व की सीमा",
      term9Desc: "यह एक महत्वपूर्ण प्रावधान है जो वेबसाइट या उत्पादों के उपयोग से उत्पन्न होने वाले मुद्दों के लिए जिम्मेदारी की सीमा स्पष्ट करके स्टॉकिस्ट को कानूनी दावों से सुरक्षा प्रदान करता है।",

      term10: "समाप्ति और निकास",
      term10Desc: "उन शर्तों का विवरण दिया गया है जिनके अंतर्गत कोई भी पक्ष समझौते को समाप्त कर सकता है, जिसमें अनुबंध उल्लंघन, नोटिस अवधि, और समाप्ति के बाद की जिम्मेदारियाँ (जैसे ब्रांड के उपयोग को बंद करना) शामिल हैं।",

      term11: "विवाद समाधान और शासकीय कानून",
      term11Desc: "विवादों के समाधान की प्रक्रियाएँ, जैसे मध्यस्थता या पंचाट, और वह क्षेत्राधिकार जिसके कानून इस समझौते को नियंत्रित करेंगे, कानूनी स्पष्टता प्रदान करने के लिए निर्धारित किए गए हैं।",

      // Fee Section
      feeTitle: 'निवेश विवरण',
      feeAmount: 'स्टॉकिस्ट लागत: ₹15,000 (पंद्रह हज़ार)',
      feeValidity: 'प्रारंभ तिथि से 2 वर्ष के लिए वैध',

      // Form Section
      formTitle: 'स्टॉकिस्ट आवेदन पत्र',
      personalDetails: 'व्यक्तिगत विवरण',
      backgroundDetails: 'शैक्षिक और पेशेवर विवरण',



      // Form Labels
      name: 'पूरा नाम',
      address: 'पूरा पता',
      contactNumbers: 'संपर्क नंबर',
      email: 'ईमेल आईडी',
      education: 'शिक्षा',
      skills: 'कौशल',
      currentProfession: 'वर्तमान पेशा / व्यवसाय',
      hobbies: 'शौक',
      propertyType: 'संपत्ति का प्रकार',
      propertySize: 'आकार (वर्ग फुट में)',
      propertyLocation: 'स्थान / पता',
      neighborhoodBrands: 'पड़ोस के ब्रांड',
      assistance: 'क्या कोई और इस व्यवसाय में आपकी मदद करेगा?',
      experience: 'समान व्यवसाय में पिछला अनुभव',
      franchiseExperience: 'फ्रेंचाइजिंग में पिछला अनुभव',
      references: 'संदर्भ (नाम और संपर्क)',

      // Options
      propertyOptions: ['स्वामित्व', 'किराए पर', 'लीज पर'],
      yesNoOptions: ['हाँ', 'नहीं'],

      // Buttons
      submit: 'आवेदन जमा करें',
      reset: 'फॉर्म रीसेट करें',


      // Disclaimer
      disclaimer: 'इस फॉर्म को जमा करके, मैं स्वीकार करता/करती हूं कि मैंने देहाती स्टॉकिस्ट समझौते की शर्तों और शर्तों को पढ़ और स्वीकार कर लिया है।'
    }
  };

  const t = translations[language];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };



  const handleReset = () => {
    setFormData({
      name: '',
      address: '',
      contactNumbers: '',
      email: '',
      education: '',
      skills: '',
      currentProfession: '',
      hobbies: '',
      propertyType: '',
      propertySize: '',
      propertyLocation: '',
      neighborhoodBrands: '',
      assistance: '',
      experience: '',
      franchiseExperience: '',
      references: ''
    });
  };

  const terms = [
    { title: t.term1, desc: t.term1Desc },
    { title: t.term2, desc: t.term2Desc },
    { title: t.term3, desc: t.term3Desc },
    { title: t.term4, desc: t.term4Desc },
    { title: t.term5, desc: t.term5Desc },
    { title: t.term6, desc: t.term6Desc },
    { title: t.term7, desc: t.term7Desc },
    { title: t.term8, desc: t.term8Desc },
    { title: t.term9, desc: t.term9Desc },
    { title: t.term10, desc: t.term10Desc },
    { title: t.term11, desc: t.term11Desc }
  ];





  const handleSubmit = async (e) => {

    e.preventDefault();
    setIsLoading(true);
    const payload = {
      name: formData.name,
      address: formData.address,
      contactNumber: formData.contactNumbers,
      email: formData.email,
      education: formData.education,
      skills: formData.skills,
      currentProfession: formData.currentProfession,
      hobbies: formData.hobbies,
      propertyType: formData.propertyType,
      size: formData.propertySize,
      location: formData.propertyLocation,
      neighborhoodBrands: formData.neighborhoodBrands,
      helperName: formData.assistance,
      prevExpSimilar: formData.experience,
      prevExpFranchising: formData.franchiseExperience,
      references: formData.references
    };


    try {
      const response = await api.post("/api/public/catalog/submit-stockist-enquiry",
        payload,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      console.log(response.data);

      if (response.data.status === 200) {
        toast.success(response.data.message, { className: "big-toast" });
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50 p-4 md:p-6">

      {/* Language Toggle */}
      <div className="fixed top-30 right-6  z-[9999]">
        <div className="flex bg-white rounded-full p-1 shadow-lg">
          <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'english'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-600 hover:text-blue-600'
            }`}
            onClick={() => setLanguage('english')}
          >
            🇬🇧 English
          </button>

          <button
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'hindi'
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
                : 'text-gray-600 hover:text-amber-600'
              }`}
            onClick={() => setLanguage('hindi')}
          > 🇮🇳 हिंदी
          </button>
        </div>
      </div>




      <div className="relative rounded-2xl p-8 md:p-15 md:mt-20 text-white shadow-2xl mb-8 md:w-5/6 md:ml-32 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${careersImage})` }}>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 ">
              <h1 className="text-3xl md:text-4xl font-bold mb-2"> {t.title}  </h1>

              <p className="text-lg mb-3 text-white/90"> {t.subTitle}</p>
            </div>
            <div className="bg-white text-blue-800 rounded-xl p-6 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">₹15,000</div>
                <div className="text-sm text-gray-600">
                  {language === 'english' ? 'One Time Fee' : 'एक बार का शुल्क'}
                </div>
                <div className="text-sm font-medium mt-2">
                  {language === 'english' ? 'Valid for 2 Years' : '2 वर्ष वैध'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Agreement */}
          <div className="space-y-6">
            {/* Agreement Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-amber-600  ">{t.agreementTitle}</h2>
                  <p className="text-amber-600  ">{t.agreementSubtitle}</p>
                </div>
                <span className="bg-green-100 text-amber-600   px-3 py-1 rounded-full text-sm font-medium">
                  2 {language === 'english' ? 'Years' : 'वर्ष'}
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{t.overview}</h3>
                <p className="text-gray-600 leading-relaxed">{t.overviewText}</p>
              </div>

              {/* Key Terms */}
              <div>
                <h3 className="text-xl font-bold text-amber-600   mb-4 pb-2 border-b border-green-200">
                  {t.keyTerms}
                </h3>
                <div className="space-y-4">
                  {terms.map((term, index) => (
                    <div key={index} className="bg-green-50 p-4 rounded-xl border-l-4 border-amber-500">
                      <h4 className="font-semibold text-amber-600   mb-2">{term.title}</h4>
                      <p className="text-gray-600 text-sm">{term.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fee Section */}
              <div className="mt-8 p-6 bg-gradient-to-r from-amber-50 to-green-50 rounded-xl border border-amber-200">
                <h3 className="text-lg font-bold text-amber-800 mb-2">{t.feeTitle}</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-amber-600  ">{t.feeAmount}</p>
                    <p className="text-amber-700">{t.feeValidity}</p>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Application Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100">
            <h2 className="text-2xl font-bold text-amber-600   mb-6">{t.formTitle}</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Details */}
              <div className="bg-green-50 p-5 rounded-xl">
                <h3 className="text-lg font-semibold text-amber-600   mb-4 flex items-center">
                  <span className="bg-green-100 p-2 rounded-lg mr-3">
                    <svg className="w-5 h-5 text-amber-600  " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  {t.personalDetails}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.name}*</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.contactNumbers}*</label>
                    <input type="tel" name="contactNumbers" value={formData.contactNumbers} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.address}*</label>
                    <textarea name="address" value={formData.address} onChange={handleInputChange} rows="2"
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}*</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Background Details */}
              <div className="bg-green-50 p-5 rounded-xl">
                <h3 className="text-lg font-semibold text-amber-600   mb-4 flex items-center">
                  <span className="bg-green-100 p-2 rounded-lg mr-3">
                    <svg className="w-5 h-5 text-amber-600  " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    </svg>
                  </span>
                  {t.backgroundDetails}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.education}</label>
                    <input type="text" name="education" value={formData.education} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.skills}</label>
                    <input type="text" name="skills" value={formData.skills} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.currentProfession}</label>
                    <input type="text" name="currentProfession" value={formData.currentProfession}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.hobbies}</label>
                    <input type="text" name="hobbies" value={formData.hobbies} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.propertyType}</label>
                    <select name="propertyType" value={formData.propertyType} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">{language === 'english' ? 'Select' : 'चुनें'}</option>
                      {t.propertyOptions.map((option, index) => (
                        <option key={index} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.propertySize}</label>
                    <input type="text" name="propertySize" value={formData.propertySize} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.propertyLocation}</label>
                    <input type="text" name="propertyLocation" value={formData.propertyLocation} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.neighborhoodBrands}</label>
                    <input type="text" name="neighborhoodBrands" value={formData.neighborhoodBrands} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>


                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.assistance}</label>
                    <select name="assistance" value={formData.assistance} onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">{language === 'english' ? 'Select' : 'चुनें'}</option>
                      {t.yesNoOptions.map((option, index) => (
                        <option key={index} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.experience}</label>
                    <textarea name="experience" value={formData.experience} onChange={handleInputChange} rows="2"
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.franchiseExperience}</label>
                    <textarea name="franchiseExperience" value={formData.franchiseExperience} onChange={handleInputChange}
                      rows="2"
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.references}</label>
                    <textarea name="references" value={formData.references} onChange={handleInputChange} rows="2"
                      className="w-full px-4 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Disclaimer & Buttons */}
              <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
                <p className="text-sm text-amber-800 mb-4 italic">{t.disclaimer}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Form Actions */}
                  <button type="submit" disabled={isLoading}
                    className={`w-full py-4 cursor-pointer rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 transform active:scale-[0.98] transition-all
                 ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110'}`}
                  > {isLoading ? "Submitting..." : t.submit}
                  </button>


                  <button type="button" onClick={handleReset}
                    className="flex-1 bg-white hover:bg-gray-50 text-gray-700 py-3 px-6 rounded-lg font-medium border border-gray-300 transition-colors"
                  >
                    {t.reset}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>


      </div>
    </div>
  );
};

export default Stockist;