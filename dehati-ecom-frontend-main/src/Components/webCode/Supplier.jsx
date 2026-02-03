import React, { useState } from 'react';
import careersImage from '../assets/Imaige/Supplierimage.jpg'
import api from "../../api/Oxios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const Supplier = () => {
  const [language, setLanguage] = useState('english');
  const [activeTab, setActiveTab] = useState('terms');
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    personalDetails: {
      name: '',
      address: '',
      contactNumbers: '',
      email: ''
    },
    backgroundDetails: {
      education: '',
      skills: '',
      currentProfession: '',
      hobbies: '',
      propertyDetails: {
        type: '',
        size: '',
        location: '',
        neighborhoodBrands: ''
      }
    },
    otherDetails: {
      assistance: '',
      previousExperience: '',
      franchisingExperience: '',
      references: ''
    },
    termsAccepted: false
  });

  const content = {
    english: {
      title: "DEHATI e-commerce Supplier Agreement Portal",
      subtitle: "Become an Official Supplier Partner",
      description: "A legally binding contract that outlines the terms and conditions for operating as a supplier using DEHATI's established brand, trademarks, and business systems.",

      // Tabs
      tabs: {
        terms: "Terms & Conditions",

        benefits: "Benefits"
      },

      // Terms Content
      termsTitle: "Key Terms and Conditions",
      terms: [
        {
          icon: "📍",
          title: "Grant of Rights and Territory",
          content:
            "The agreement specifies the right granted to the supplier to use the brand name and business model, and defines the geographic area (territory) where the supplier may operate, including rules related to online sales and exclusivity."
        },
        {
          icon: "📅",
          title: "Term and Renewal",
          content:
            "The duration of the agreement is two years, and the conditions under which it may be renewed or extended are clearly defined."
        },
        {
          icon: "💰",
          title: "Fees and Payments",
          content:
            "This section details all financial obligations, including initial supplier fees, ongoing royalties (typically a percentage of gross sales), and contributions toward advertising or marketing funds."
        },
        {
          icon: "⚙️",
          title: "Operational and Quality Control",
          content:
            "The stockist must adhere to the supplier’s established operating standards and guidelines to ensure brand consistency, including product quality and the design and layout of the e-commerce website."
        },
        {
          icon: "🏛️",
          title: "Intellectual Property (IP) Usage",
          content:
            "The agreement outlines the limited rights granted to the supplier to use trademarks, logos, and proprietary information, and strictly prohibits any misuse."
        },
        {
          icon: "👨‍🏫",
          title: "Training and Support",
          content:
            "The supplier is responsible for providing initial training and ongoing support, including technical assistance and marketing support, to the franchisee."
        },
        {
          icon: "🛒",
          title: "E-commerce and Online Trading",
          content:
            "Specific clauses govern online business activities, including compliance with data protection laws (such as the IT Act), responsibility for online transactions, and handling customer complaints related to online purchases."
        },
        {
          icon: "🚚",
          title: "Shipping, Delivery, and Returns",
          content:
            "Policies regarding order fulfillment, shipping timelines, delivery partners, and the handling of returns, refunds, and warranties are clearly defined to manage customer expectations."
        },
        {
          icon: "⚖️",
          title: "Limitation of Liability",
          content:
            "This clause limits the supplier’s liability by clarifying the extent of responsibility for issues arising from the use of the website or supplied products."
        },
        {
          icon: "🚪",
          title: "Termination and Exit",
          content:
            "The conditions under which either party may terminate the agreement are specified, including breach of contract provisions, notice periods, and post-termination obligations such as ceasing use of the brand."
        },
        {
          icon: "🤝",
          title: "Dispute Resolution and Governing Law",
          content:
            "Procedures for resolving disputes, such as mediation or arbitration, and the jurisdiction and laws governing the agreement are established to provide legal certainty."
        }
      ],

      // Benefits
      benefitsTitle: "Supplier Benefits",
      benefits: [
        "Access to established DEHATI brand and customer base",
        "Comprehensive training and ongoing support",
        "Marketing and advertising assistance",
        "E-commerce platform integration",
        "Lower investment compared to full franchise",
        "Flexible operational requirements",
        "Regular business growth opportunities",
        "Technical and operational guidance"
      ],

      // Form Labels
      formTitle: "Supplier Application Form",
      personalDetails: "Personal Details",
      name: "Full Name",
      address: "Complete Address",
      contactNumbers: "Contact Numbers",
      email: "Email Address",

      backgroundDetails: "Background Details",
      education: "Education Qualification",
      skills: "Skills & Expertise",
      currentProfession: "Current Profession / Business",
      hobbies: "Hobbies & Interests",

      propertyDetails: "Property Details",
      propertyType: "Property Type",
      propertyOptions: ["Owned", "Rented", "Leased"],
      size: "Property Size",
      location: "Property Location / Address",
      neighborhoodBrands: "Neighborhood Brands (Nearby Businesses)",

      otherDetails: "Other Details",
      assistance: "Will anybody else help you in this business?",
      previousExperience: "Previous experience in similar business",
      franchisingExperience: "Previous experience in franchising/supplying",
      references: "References (if any)",

      termsCheckbox: "I agree to the Terms and Conditions of DEHATI Supplier Agreement",

      disclaimer: "Supplier's cost Rs.5,000/- (Five thousand) amount and valid for two years from the date of start",

      // Buttons
      submit: "Submit Application",
      clear: "Clear Form",
      downloadAgreement: "Download Agreement PDF",
      contactSupport: "Contact Support",

      // Stats
      stats: {
        suppliers: "500+",
        cities: "50+",
        renewal: "95%",
        support: "24/7"
      }
    },

    hindi: {
      title: "देहाती ई-कॉमर्स आपूर्तिकर्ता समझौता पोर्टल",
      subtitle: "आधिकारिक आपूर्तिकर्ता भागीदार बनें",
      description: "देहाती के स्थापित ब्रांड, ट्रेडमार्क और व्यावसायिक प्रणालियों का उपयोग करके आपूर्तिकर्ता के रूप में काम करने की शर्तों और नियमों को रेखांकित करने वाला एक कानूनी रूप से बाध्यकारी समझौता।",

      // Tabs in Hindi
      tabs: {
        terms: "नियम एवं शर्तें",

        benefits: "लाभ"
      },

      // Terms Content in Hindi
      termsTitle: "मुख्य नियम एवं शर्तें",
      terms: [
        {
          icon: "📍",
          title: "अधिकार और क्षेत्र",
          content:
            "यह समझौता आपूर्तिकर्ता को ब्रांड नाम और व्यवसाय मॉडल के उपयोग का अधिकार देता है तथा उस भौगोलिक क्षेत्र को परिभाषित करता है जहाँ आपूर्तिकर्ता संचालन कर सकता है, जिसमें ऑनलाइन बिक्री और विशेषाधिकार से संबंधित नियम शामिल हैं।"
        },
        {
          icon: "📅",
          title: "अवधि और नवीनीकरण",
          content:
            "इस समझौते की अवधि दो वर्ष है और इसके नवीनीकरण या विस्तार की शर्तें स्पष्ट रूप से निर्धारित की गई हैं।"
        },
        {
          icon: "💰",
          title: "शुल्क और भुगतान",
          content:
            "इस खंड में सभी वित्तीय दायित्वों का विवरण दिया गया है, जिसमें प्रारंभिक आपूर्तिकर्ता शुल्क, निरंतर रॉयल्टी (आमतौर पर कुल बिक्री का प्रतिशत) और विज्ञापन या विपणन निधि में योगदान शामिल है।"
        },
        {
          icon: "⚙️",
          title: "संचालन और गुणवत्ता नियंत्रण",
          content:
            "ब्रांड की एकरूपता बनाए रखने के लिए स्टॉकिस्ट को आपूर्तिकर्ता द्वारा निर्धारित संचालन मानकों और गुणवत्ता दिशानिर्देशों का पालन करना होगा, जिसमें उत्पाद की गुणवत्ता और ई-कॉमर्स वेबसाइट का डिज़ाइन व लेआउट शामिल है।"
        },
        {
          icon: "🏛️",
          title: "बौद्धिक संपदा (IP) का उपयोग",
          content:
            "यह समझौता ट्रेडमार्क, लोगो और स्वामित्व वाली जानकारी के सीमित उपयोग की अनुमति देता है तथा इनके किसी भी प्रकार के दुरुपयोग को सख्ती से प्रतिबंधित करता है।"
        },
        {
          icon: "👨‍🏫",
          title: "प्रशिक्षण और सहायता",
          content:
            "आपूर्तिकर्ता फ्रेंचाइज़ी को प्रारंभिक प्रशिक्षण और निरंतर सहायता प्रदान करने के लिए उत्तरदायी होगा, जिसमें तकनीकी सहायता और विपणन सहयोग शामिल है।"
        },
        {
          icon: "🛒",
          title: "ई-कॉमर्स और ऑनलाइन व्यापार",
          content:
            "इसमें ऑनलाइन व्यापार से संबंधित प्रावधान शामिल हैं, जैसे डेटा सुरक्षा कानूनों (जैसे आईटी अधिनियम) का पालन, ऑनलाइन लेनदेन की जिम्मेदारी और ऑनलाइन खरीदारों की शिकायतों का निपटान।"
        },
        {
          icon: "🚚",
          title: "शिपिंग, डिलीवरी और रिटर्न",
          content:
            "ऑर्डर पूर्ति, शिपिंग समयसीमा, डिलीवरी पार्टनर तथा रिटर्न, रिफंड और वारंटी से संबंधित नीतियाँ ग्राहक अपेक्षाओं को प्रबंधित करने के लिए स्पष्ट रूप से निर्धारित की गई हैं।"
        },
        {
          icon: "⚖️",
          title: "दायित्व की सीमा",
          content:
            "यह प्रावधान वेबसाइट या उत्पादों के उपयोग से उत्पन्न समस्याओं के लिए आपूर्तिकर्ता की जिम्मेदारी की सीमा को स्पष्ट करता है और कानूनी दावों से सुरक्षा प्रदान करता है।"
        },
        {
          icon: "🚪",
          title: "समाप्ति और निकास",
          content:
            "इसमें उन परिस्थितियों का विवरण दिया गया है जिनमें कोई भी पक्ष समझौते को समाप्त कर सकता है, जिसमें अनुबंध उल्लंघन, नोटिस अवधि और ब्रांड का उपयोग बंद करने जैसी समाप्ति-पश्चात जिम्मेदारियाँ शामिल हैं।"
        },
        {
          icon: "🤝",
          title: "विवाद समाधान और लागू कानून",
          content:
            "विवादों के समाधान की प्रक्रिया, जैसे मध्यस्थता या पंचाट, तथा वह क्षेत्राधिकार और कानून जिनके अंतर्गत यह समझौता शासित होगा, कानूनी स्पष्टता के लिए निर्धारित किए गए हैं।"
        }
      ],

      // Benefits in Hindi
      benefitsTitle: "आपूर्तिकर्ता लाभ",
      benefits: [
        "स्थापित देहाती ब्रांड और ग्राहक आधार तक पहुंच",
        "व्यापक प्रशिक्षण और निरंतर सहायता",
        "विपणन और विज्ञापन सहायता",
        "ई-कॉमर्स प्लेटफॉर्म एकीकरण",
        "पूर्ण फ्रैंचाइज़ी की तुलना में कम निवेश",
        "लचीली परिचालन आवश्यकताएं",
        "नियमित व्यवसाय विकास के अवसर",
        "तकनीकी और परिचालन मार्गदर्शन"
      ],

      // Form Labels in Hindi
      formTitle: "आपूर्तिकर्ता आवेदन फॉर्म",
      personalDetails: "व्यक्तिगत विवरण",
      name: "पूरा नाम",
      address: "पूरा पता",
      contactNumbers: "संपर्क नंबर",
      email: "ईमेल पता",

      backgroundDetails: "पृष्ठभूमि विवरण",
      education: "शैक्षिक योग्यता",
      skills: "कौशल और विशेषज्ञता",
      currentProfession: "वर्तमान पेशा / व्यवसाय",
      hobbies: "शौक और रुचियां",

      propertyDetails: "संपत्ति विवरण",
      propertyType: "संपत्ति का प्रकार",
      propertyOptions: ["स्वामित्व", "किराए पर", "पट्टे पर"],
      size: "संपत्ति का आकार",
      location: "संपत्ति का स्थान / पता",
      neighborhoodBrands: "पड़ोस के ब्रांड (आस-पास के व्यवसाय)",

      otherDetails: "अन्य विवरण",
      assistance: "क्या इस व्यवसाय में कोई और आपकी मदद करेगा?",
      previousExperience: "समान व्यवसाय में पिछला अनुभव",
      franchisingExperience: "फ्रैंचाइज़िंग/आपूर्ति में पिछला अनुभव",
      references: "संदर्भ (यदि कोई हो)",

      termsCheckbox: "मैं देहाती आपूर्तिकर्ता समझौते की नियमों और शर्तों से सहमत हूं",

      disclaimer: "आपूर्तिकर्ता की लागत ₹5,000/- (पांच हजार) रुपये और शुरुआत की तारीख से दो वर्ष के लिए वैध",

      // Buttons in Hindi
      submit: "आवेदन जमा करें",
      clear: "फॉर्म साफ करें",
      downloadAgreement: "समझौता PDF डाउनलोड करें",
      contactSupport: "सहायता से संपर्क करें",

      // Stats in Hindi
      stats: {
        suppliers: "500+",
        cities: "50+",
        renewal: "95%",
        support: "24/7"
      }
    }
  };

  const currentContent = content[language];

  const handleInputChange = (section, field, value, subSection = null) => {
    setFormData(prev => ({
      ...prev,
      [section]: subSection
        ? {
          ...prev[section],
          [subSection]: {
            ...prev[section][subSection],
            [field]: value
          }
        }
        : {
          ...prev[section],
          [field]: value
        }
    }));
  };



  const handleClear = () => {
    setFormData({
      personalDetails: {
        name: '',
        address: '',
        contactNumbers: '',
        email: ''
      },
      backgroundDetails: {
        education: '',
        skills: '',
        currentProfession: '',
        hobbies: '',
        propertyDetails: {
          type: '',
          size: '',
          location: '',
          neighborhoodBrands: ''
        }
      },
      otherDetails: {
        assistance: '',
        previousExperience: '',
        franchisingExperience: '',
        references: ''
      },
      termsAccepted: false
    });
  };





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
      const response = await api.post("/api/public/catalog/submit-supplier-application",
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-6 ">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto ">
        <div className="flex justify-end top-25 fixed right-10 z-40 mb-6">
          <div className="flex bg-white rounded-full p-1 shadow-lg">
            <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'english'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-600 hover:text-blue-600'}`} onClick={() => setLanguage('english')}
            >
              🇬🇧 English
            </button>
            <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'hindi'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
              : 'text-gray-600 hover:text-green-600'}`}
              onClick={() => setLanguage('hindi')}  > 🇮🇳 हिंदी
            </button>
          </div>
        </div>

        {/* Main Header */}
        <div className="relative rounded-2xl mt-15 p-8 md:p-10 text-white shadow-2xl mb-8  bg-cover bg-center overflow-hidden"
          style={{ backgroundImage: `url(${careersImage})` }}>
          {/* Content */}
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0 ">
                <h1 className="text-3xl md:text-4xl font-bold mb-2"> {currentContent.title}  </h1>

                <div className="max-w-3xl rounded-xl p-5  bg-black/50  text-white">
                  <p className="text-lg mb-3 text-white/90"> {currentContent.subtitle}</p>
                  <p className="text-white/80 leading-relaxed">{currentContent.description}</p>
                </div>

              </div>

              <div className="bg-white text-blue-800 rounded-xl p-6 shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">₹5,000</div>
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


        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-blue-600 mb-2">{currentContent.stats.suppliers}</div>
            <div className="text-gray-600">{language === 'english' ? 'Active Suppliers' : 'सक्रिय आपूर्तिकर्ता'}</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-green-600 mb-2">{currentContent.stats.cities}</div>
            <div className="text-gray-600">{language === 'english' ? 'Cities Covered' : 'शहर कवर'}</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-purple-600 mb-2">{currentContent.stats.renewal}</div>
            <div className="text-gray-600">{language === 'english' ? 'Renewal Rate' : 'नवीनीकरण दर'}</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="text-3xl font-bold text-orange-600 mb-2">{currentContent.stats.support}</div>
            <div className="text-gray-600">{language === 'english' ? 'Support' : 'समर्थन'}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button onClick={() => setActiveTab('terms')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${activeTab === 'terms'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50 shadow'}`}
          > {currentContent.tabs.terms}
          </button>
          <button
            onClick={() => setActiveTab('benefits')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${activeTab === 'benefits'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50 shadow'}`}
          >
            {currentContent.tabs.benefits}
          </button>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Left Column - Terms & Benefits */}
          <div className="space-y-8">
            {/* Terms & Conditions */}
            {activeTab === 'terms' && (
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">📋</span>
                  {currentContent.termsTitle}
                </h2>
                <div className="space-y-4  overflow-y-auto pr-4">
                  {currentContent.terms.map((term, index) => (
                    <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100 hover:border-blue-300 transition-all duration-300">
                      <div className="flex items-start">
                        <span className="text-2xl mr-4">{term.icon}</span>
                        <div>
                          <h3 className="font-bold text-lg text-gray-800 mb-2">{term.title}</h3>
                          <p className="text-gray-600">{term.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Benefits */}
            {activeTab === 'benefits' && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">✨</span>
                  {currentContent.benefitsTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentContent.benefits.map((benefit, index) => (
                    <div key={index} className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-green-100 hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center">
                        <span className="text-green-600 mr-3">✓</span>
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}


          </div>

          {/* Right Column - Application Form */}
          <div className="bg-white rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                <span className="mr-3">📝</span>
                {currentContent.formTitle}
              </h2>
              <div className="flex items-center text-sm text-gray-500">
                <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                {language === 'english' ? 'Open for Applications' : 'आवेदन के लिए खुला'}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Details */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">👤</span>
                  {currentContent.personalDetails}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.name} *
                    </label>
                    <input type="text" required value={formData.personalDetails.name}
                      onChange={(e) => handleInputChange('personalDetails', 'name', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors duration-300"
                      placeholder={language === 'english' ? 'Enter your full name' : 'अपना पूरा नाम दर्ज करें'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      {currentContent.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.personalDetails.email}
                      onChange={(e) => handleInputChange('personalDetails', 'email', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors duration-300"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.contactNumbers} *
                    </label>
                    <input type="tel" required value={formData.personalDetails.contactNumbers}
                      onChange={(e) => handleInputChange('personalDetails', 'contactNumbers', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors duration-300"
                      placeholder={language === 'english' ? 'Mobile Number' : 'मोबाइल नंबर'}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.address} *
                    </label>
                    <textarea
                      required
                      rows="3"
                      value={formData.personalDetails.address}
                      onChange={(e) => handleInputChange('personalDetails', 'address', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors duration-300"
                      placeholder={language === 'english' ? 'Enter complete address with PIN code' : 'पिन कोड के साथ पूरा पता दर्ज करें'}
                    />
                  </div>
                </div>
              </div>

              {/* Background Details */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">📚</span>
                  {currentContent.backgroundDetails}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.education}
                    </label>
                    <input
                      type="text"
                      value={formData.backgroundDetails.education}
                      onChange={(e) => handleInputChange('backgroundDetails', 'education', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.skills}
                    </label>
                    <input
                      type="text"
                      value={formData.backgroundDetails.skills}
                      onChange={(e) => handleInputChange('backgroundDetails', 'skills', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.currentProfession}
                    </label>
                    <input type="text"
                      value={formData.backgroundDetails.currentProfession}
                      onChange={(e) => handleInputChange('backgroundDetails', 'currentProfession', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.hobbies}
                    </label>
                    <input
                      type="text"
                      value={formData.backgroundDetails.hobbies}
                      onChange={(e) => handleInputChange('backgroundDetails', 'hobbies', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">🏢</span>
                  {currentContent.propertyDetails}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.propertyType}</label>
                    <select value={formData.backgroundDetails.propertyDetails.type}
                      onChange={(e) => handleInputChange('backgroundDetails', 'type', e.target.value, 'propertyDetails')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors duration-300"
                    >
                      <option value="">{language === 'english' ? 'Select Property Type' : 'संपत्ति का प्रकार चुनें'}</option>
                      {currentContent.propertyOptions.map((option, index) => (
                        <option key={index} value={option.toLowerCase()}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.size}
                    </label>
                    <input type="text" value={formData.backgroundDetails.propertyDetails.size}
                      onChange={(e) => handleInputChange('backgroundDetails', 'size', e.target.value, 'propertyDetails')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors duration-300"
                      placeholder={language === 'english' ? 'e.g., 500 sq ft' : 'जैसे, 500 वर्ग फुट'}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2"> {currentContent.location} </label>
                    <textarea rows="2" value={formData.backgroundDetails.propertyDetails.location}
                      onChange={(e) => handleInputChange('backgroundDetails', 'location', e.target.value, 'propertyDetails')}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors duration-300"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.neighborhoodBrands} </label>
                    <input type="text" value={formData.backgroundDetails.propertyDetails.neighborhoodBrands}
                      onChange={(e) => handleInputChange('backgroundDetails', 'neighborhoodBrands', e.target.value, 'propertyDetails')}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Other Details */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">  <span className="mr-2">📋</span> {currentContent.otherDetails}  </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.assistance}</label>
                    <textarea rows="2" value={formData.otherDetails.assistance}
                      onChange={(e) => handleInputChange('otherDetails', 'assistance', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.previousExperience}
                    </label>
                    <textarea rows="2" value={formData.otherDetails.previousExperience}
                      onChange={(e) => handleInputChange('otherDetails', 'previousExperience', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {currentContent.franchisingExperience}
                    </label>
                    <textarea rows="2" value={formData.otherDetails.franchisingExperience}
                      onChange={(e) => handleInputChange('otherDetails', 'franchisingExperience', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{currentContent.references}</label>
                    <textarea rows="2" value={formData.otherDetails.references}
                      onChange={(e) => handleInputChange('otherDetails', 'references', e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Terms Acceptance */}
              <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl">
                <div className="flex items-start">
                  <input type="checkbox" id="terms" checked={formData.termsAccepted}
                    onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                    className="mt-1 mr-3 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="terms" className="text-gray-700">{currentContent.termsCheckbox}</label>
                </div>
                <div className="mt-4 p-4 bg-white rounded-lg border border-red-200">
                  <div className="flex items-center text-red-600 mb-2">
                    <span className="mr-2">⚠️</span>
                    <span className="font-semibold">{language === 'english' ? 'Important Disclaimer' : 'महत्वपूर्ण अस्वीकरण'}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{currentContent.disclaimer}</p>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center"
                >
                  <span className="mr-2">🗑️</span>
                  {currentContent.clear}
                </button>
                <button type="submit" disabled={isLoading}
                  className={`flex-1 px-6 py-4  text-white font-bold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center
                    ${isLoading ? 'bg-slate-400 cursor-not-allowed' : "bg-gradient-to-r from-blue-600 to-indigo-600"}`}
                >
                <span className="mr-2">🚀</span>
                {currentContent.submit}
              </button>

      

          </div>
        </form>
      </div>
    </div>
      </div >
    </div >
  );
};

export default Supplier;