import React, { useState } from 'react';
import careersImage from '../assets/Imaige/Supplierimage.jpg'
import api from "../../api/Oxios";
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const Puc = () => {
  const [language, setLanguage] = useState('english');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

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
    }
  });

  const content = {
    english: {
      title: "DEHATI e-commerce PUC Agreement Portal",
      subtitle: "Partner Unit Contract Application",
      description: "A legally binding contract that outlines the terms and conditions for operating an online business using DEHATI's established brand, trademarks, and business systems.",

      // Agreement Terms
      termsTitle: "Key Terms and Conditions",
      terms: [
        {
          title: "Grant of Rights and Territory",
          subtitle: "The agreement specifies the rights granted to the PUC to use the brand name and business model, along with the defined geographic area (territory) where operations are permitted, including rules related to online sales and exclusivity."
        },
        {
          title: "Term and Renewal",
          subtitle: "The duration of the agreement is two years, with clearly defined conditions for renewal or extension are clearly defined."
        },
        {
          title: "Fees and Payments",
          subtitle: "This section outlines all financial obligations, including initial PUC fees, ongoing royalties (usually a percentage of gross sales), and contributions toward advertising or marketing funds."
        },
        {
          title: "Operational and Quality Control",
          subtitle: "The PUC must follow the established operating standards and guidelines to maintain brand consistency, including product quality and the look and layout of the e-commerce website."
        },
        {
          title: "Intellectual Property (IP) Usage",
          subtitle: "The agreement defines the limited rights of the PUC to use trademarks, logos, and proprietary information and strictly prohibits any misuse."
        },
        {
          title: "Training and Support",
          subtitle: "The PUC is responsible for providing initial training and ongoing support, including technical assistance and marketing support, to the franchisee."
        },
        {
          title: "E-commerce and Online Trading",
          subtitle: "Specific clauses regulate online business activities, including data protection compliance (such as the IT Act), responsibility for online transactions, and customer complaint handling."
        },
        {
          title: "Shipping, Delivery, and Returns",
          subtitle: "Clear policies are defined for order fulfillment, shipping timelines, delivery partners, and the handling of returns, refunds, and warranties."
        },
        {
          title: "Limitation of Liability",
          subtitle: "This clause limits the PUC’s legal liability by clearly defining responsibility for issues arising from the use of the website or supplied products."
        },
        {
          title: "Termination and Exit",
          subtitle: "The agreement explains the conditions under which either party may terminate the contract, including breach terms, notice periods, and post-termination obligations."
        },
        {
          title: "Dispute Resolution and Governing Law",
          subtitle: "Procedures for resolving disputes, such as mediation or arbitration, along with the applicable governing law and jurisdiction, are clearly established."
        }
      ],


      // Form Labels
      formTitle: "PUC Application Form",
      personalDetails: "Personal Details",
      name: "Name",
      address: "Address",
      contactNumbers: "Contact Numbers",
      email: "Email ID",

      backgroundDetails: "Background Details",
      education: "Education",
      skills: "Skills",
      currentProfession: "Current Profession / Business",
      hobbies: "Hobbies",

      propertyDetails: "Property Details",
      propertyType: "Property: Owned / Rented / Leased",
      size: "Size",
      location: "Location / Address",
      neighborhoodBrands: "Neighborhood Brands",

      otherDetails: "Other Details",
      assistance: "Will anybody else help you in this business?",
      previousExperience: "Previous experience in similar business",
      franchisingExperience: "Previous experience in franchising",
      references: "References",

      disclaimer: "PUC's cost Rs.10,000/- (Ten thousand) amount and valid for two years from the date of start",

      // Buttons
      submit: "Submit Application",
      clear: "Clear Form",
      applyNow: "Apply Now",
      readTerms: "Read Terms"
    },

    hindi: {
      title: "देहाती ई-कॉमर्स PUC समझौता पोर्टल",
      subtitle: "पार्टनर यूनिट कॉन्ट्रैक्ट आवेदन",
      description: "डेहाटी के स्थापित ब्रांड, ट्रेडमार्क और व्यावसायिक प्रणालियों का उपयोग करके ऑनलाइन व्यवसाय संचालित करने की शर्तों और नियमों को रेखांकित करने वाला एक कानूनी रूप से बाध्यकारी समझौता।",

      // Agreement Terms in Hindi
      termsTitle: "मुख्य नियम एवं शर्तें",
      terms: [
        {
          title: "अधिकार और क्षेत्र प्रदान करना",
          subtitle: "यह समझौता पीयूसी (PUC) को ब्रांड नाम और व्यवसाय मॉडल के उपयोग का अधिकार देता है तथा उस भौगोलिक क्षेत्र को परिभाषित करता है जहाँ संचालन की अनुमति है, जिसमें ऑनलाइन बिक्री और विशेषाधिकार से संबंधित नियम शामिल हैं।"
        },
        {
          title: "अवधि और नवीनीकरण",
          subtitle: "इस समझौते की अवधि दो वर्ष है और इसके नवीनीकरण या विस्तार की शर्तें स्पष्ट रूप से निर्धारित की गई हैं।"
        },
        {
          title: "शुल्क और भुगतान",
          subtitle: "इस खंड में सभी वित्तीय दायित्वों का विवरण दिया गया है, जिसमें प्रारंभिक पीयूसी शुल्क, निरंतर रॉयल्टी (आमतौर पर कुल बिक्री का प्रतिशत) और विज्ञापन या विपणन निधि में योगदान शामिल है।"
        },
        {
          title: "संचालन और गुणवत्ता नियंत्रण",
          subtitle: "ब्रांड की एकरूपता बनाए रखने के लिए पीयूसी को निर्धारित संचालन मानकों और गुणवत्ता दिशानिर्देशों का पालन करना होगा, जिसमें उत्पाद गुणवत्ता और ई-कॉमर्स वेबसाइट का स्वरूप शामिल है।"
        },
        {
          title: "बौद्धिक संपदा (IP) का उपयोग",
          subtitle: "यह समझौता ट्रेडमार्क, लोगो और स्वामित्व वाली जानकारी के सीमित उपयोग की अनुमति देता है तथा इनके किसी भी दुरुपयोग को सख्ती से प्रतिबंधित करता है।"
        },
        {
          title: "प्रशिक्षण और सहायता",
          subtitle: "पीयूसी फ्रेंचाइज़ी को प्रारंभिक प्रशिक्षण और निरंतर सहायता प्रदान करने के लिए उत्तरदायी होगा, जिसमें तकनीकी सहायता और विपणन सहयोग शामिल है।"
        },
        {
          title: "ई-कॉमर्स और ऑनलाइन व्यापार",
          subtitle: "इसमें ऑनलाइन व्यापार से संबंधित प्रावधान शामिल हैं, जैसे डेटा सुरक्षा अनुपालन (आईटी अधिनियम), ऑनलाइन लेनदेन की जिम्मेदारी और ग्राहक शिकायतों का निपटान।"
        },
        {
          title: "शिपिंग, डिलीवरी और रिटर्न",
          subtitle: "ऑर्डर पूर्ति, शिपिंग समयसीमा, डिलीवरी पार्टनर तथा रिटर्न, रिफंड और वारंटी से संबंधित स्पष्ट नीतियाँ निर्धारित की गई हैं।"
        },
        {
          title: "दायित्व की सीमा",
          subtitle: "यह प्रावधान वेबसाइट या उत्पादों के उपयोग से उत्पन्न किसी भी समस्या के लिए पीयूसी की जिम्मेदारी की सीमा को स्पष्ट करता है और कानूनी दावों से सुरक्षा प्रदान करता है।"
        },
        {
          title: "समाप्ति और निकास",
          subtitle: "इसमें उन परिस्थितियों का विवरण दिया गया है जिनमें कोई भी पक्ष समझौते को समाप्त कर सकता है, जिसमें अनुबंध उल्लंघन, नोटिस अवधि और समाप्ति के बाद की जिम्मेदारियाँ शामिल हैं।"
        },
        {
          title: "विवाद समाधान और लागू कानून",
          subtitle: "विवादों के समाधान की प्रक्रिया, जैसे मध्यस्थता या पंचाट, तथा वह क्षेत्राधिकार और कानून जिनके अंतर्गत यह समझौता शासित होगा, स्पष्ट रूप से निर्धारित किए गए हैं।"
        }
      ],

      // Form Labels in Hindi
      formTitle: "PUC आवेदन फॉर्म",
      personalDetails: "व्यक्तिगत विवरण",
      name: "नाम",
      address: "पता",
      contactNumbers: "संपर्क नंबर",
      email: "ईमेल आईडी",

      backgroundDetails: "पृष्ठभूमि विवरण",
      education: "शिक्षा",
      skills: "कौशल",
      currentProfession: "वर्तमान पेशा / व्यवसाय",
      hobbies: "शौक",

      propertyDetails: "संपत्ति विवरण",
      propertyType: "संपत्ति: स्वामित्व / किराए पर / पट्टे पर",
      size: "आकार",
      location: "स्थान / पता",
      neighborhoodBrands: "पड़ोस के ब्रांड",

      otherDetails: "अन्य विवरण",
      assistance: "क्या इस व्यवसाय में कोई और आपकी मदद करेगा?",
      previousExperience: "समान व्यवसाय में पिछला अनुभव",
      franchisingExperience: "फ्रैंचाइज़िंग में पिछला अनुभव",
      references: "संदर्भ",

      disclaimer: "PUC की लागत ₹10,000/- (दस हजार) रुपये और शुरुआत की तारीख से दो वर्ष के लिए वैध",

      // Buttons in Hindi
      submit: "आवेदन जमा करें",
      clear: "फॉर्म साफ करें",
      applyNow: "अभी आवेदन करें",
      readTerms: "नियम पढ़ें"
    }
  };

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
      }
    });
  };

  const currentContent = content[language];



  const handleSubmit = async (e) => {
   
    e.preventDefault();
     setIsLoading(true);
    const payload = {
      name: formData.personalDetails.name,
      address: formData.personalDetails.address,
      contactNumber: formData.personalDetails.contactNumbers,
      email: formData.personalDetails.email,
      education: formData.backgroundDetails.education,
      skills: formData.backgroundDetails.skills,
      currentProfession: formData.backgroundDetails.currentProfession,
      hobbies: formData.backgroundDetails.hobbies,
      propertyType: formData.backgroundDetails.propertyDetails.type,
      size: formData.backgroundDetails.propertyDetails.size,
      location: formData.backgroundDetails.propertyDetails.location,
      neighborhoodBrands: formData.backgroundDetails.propertyDetails.neighborhoodBrands,
      helperName: formData.otherDetails.assistance,
      prevExpSimilar: formData.otherDetails.previousExperience,
      prevExpFranchising: formData.otherDetails.franchisingExperience,
      references: formData.otherDetails.references
    };

    try {
      const response = await api.post("/api/public/catalog/submit-puc-application",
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
    <div className="puc-container">
      {/* Language Toggle */}

      <div className="flex justify-end mb-6 top-30 fixed z-40 right-10">
        <div className="flex bg-white rounded-full p-1 shadow-lg">
          <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${language === 'english'
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
            : 'text-gray-600 hover:text-blue-600'}`} onClick={() => setLanguage('english')}
          >
            🇬🇧 English
          </button>
          <button className={`px-6 py-2 rounded-full font-medium cursor-pointer transition-all duration-300 ${language === 'hindi'
            ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
            : 'text-gray-600 hover:text-green-600'}`}
            onClick={() => setLanguage('hindi')}  > 🇮🇳 हिंदी
          </button>
        </div>
      </div>


      {/* Header */}
      <div className="relative rounded-2xl mt-20 p-8 md:p-10 md:h-60  text-white shadow-2xl mb-8  bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${careersImage})` }}>
        <h1 className='md:text-5xl '>{currentContent.title}</h1>
        <div className='max-w-3xl rounded-xl p-3 mt-5  bg-black/50  text-white'>
          <span className="text-white">{currentContent.subtitle}</span>
          <p className="">{currentContent.description}</p>
        </div>
      </div>


      <div className="puc-content">
        {/* Left Side - Terms and Conditions */}
        <div className="terms-section">
          <div className="section-header">
            <h2>{currentContent.termsTitle}</h2>
            <div className="puc-badge">
              <span className="cost">₹10,000</span>
              <span className="validity">
                {language === 'english' ? 'Valid 2 Years' : '2 वर्ष वैध'}
              </span>
            </div>
          </div>

          <div className="terms-grid">
            {currentContent.terms.map((term, index) => (
              <div key={index} className="term-card">
                <h3>

                  <span className="term-number">{index + 1}</span>
                  {term.title}
                </h3>
                <p>{term.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Application Form */}
        <div className="form-section">
          <div className="form-header">
            <h2>{currentContent.formTitle}</h2>
            <div className="form-steps">
              <div className="step active">1</div>

            </div>
          </div>

          <form onSubmit={handleSubmit} className="puc-form">
            {/* Personal Details */}
            <div className="form-group">
              <h3 className="form-group-title">
                <span className="form-icon">👤</span>
                {currentContent.personalDetails}
              </h3>
              <div className="input-grid">
                <div className="input-group">
                  <label>{currentContent.name} *</label>
                  <input type="text" required value={formData.personalDetails.name}
                    onChange={(e) => handleInputChange('personalDetails', 'name', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.address} *</label>
                  <textarea rows="3" required  value={formData.personalDetails.address}
                    onChange={(e) => handleInputChange('personalDetails', 'address', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.contactNumbers} *</label>
                  <input type="tel" required
                    value={formData.personalDetails.contactNumbers}
                    onChange={(e) => handleInputChange('personalDetails', 'contactNumbers', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.email} *</label>
                  <input type="email" required value={formData.personalDetails.email}
                    onChange={(e) => handleInputChange('personalDetails', 'email', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Background Details */}
            <div className="form-group">
              <h3 className="form-group-title">
                <span className="form-icon">📚</span>
                {currentContent.backgroundDetails}
              </h3>
              <div className="input-grid">
                <div className="input-group">  <label>{currentContent.education}</label>
                  <input  type="text" 
                    value={formData.backgroundDetails.education}
                    onChange={(e) => handleInputChange('backgroundDetails', 'education', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.skills}</label>
                  <input type="text" 
                    value={formData.backgroundDetails.skills}
                    onChange={(e) => handleInputChange('backgroundDetails', 'skills', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.currentProfession}</label>
                  <input  type="text" required  value={formData.backgroundDetails.currentProfession}
                    onChange={(e) => handleInputChange('backgroundDetails', 'currentProfession', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.hobbies}</label>
                  <input type="text"  value={formData.backgroundDetails.hobbies}
                    onChange={(e) => handleInputChange('backgroundDetails', 'hobbies', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="form-group">
              <h3 className="form-group-title">
                <span className="form-icon">🏢</span>
                {currentContent.propertyDetails}
              </h3>
              <div className="input-grid">
                <div className="input-group">
                  <label>{currentContent.propertyType}</label>
                  <select
                    value={formData.backgroundDetails.propertyDetails.type}
                    onChange={(e) => handleInputChange('backgroundDetails', 'type', e.target.value, 'propertyDetails')}
                  >
                    <option value="">{language === 'english' ? 'Select' : 'चुनें'}</option>
                    <option value="owned">{language === 'english' ? 'Owned' : 'स्वामित्व'}</option>
                    <option value="rented">{language === 'english' ? 'Rented' : 'किराए पर'}</option>
                    <option value="leased">{language === 'english' ? 'Leased' : 'पट्टे पर'}</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>{currentContent.size}</label>
                  <input  type="text" 
                    placeholder={language === 'english' ? 'e.g., 500 sq ft' : 'जैसे, 500 वर्ग फुट'}
                    value={formData.backgroundDetails.propertyDetails.size}
                    onChange={(e) => handleInputChange('backgroundDetails', 'size', e.target.value, 'propertyDetails')}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.location}</label>
                  <textarea   rows="2"   value={formData.backgroundDetails.propertyDetails.location}
                    onChange={(e) => handleInputChange('backgroundDetails', 'location', e.target.value, 'propertyDetails')}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.neighborhoodBrands}</label>
                  <input   type="text" 
                    placeholder={language === 'english' ? 'e.g., Popular brands nearby' : 'जैसे, आसपास के लोकप्रिय ब्रांड'}
                    value={formData.backgroundDetails.propertyDetails.neighborhoodBrands}
                    onChange={(e) => handleInputChange('backgroundDetails', 'neighborhoodBrands', e.target.value, 'propertyDetails')}
                  />
                </div>
              </div>
            </div>

            {/* Other Details */}
            <div className="form-group">
              <h3 className="form-group-title">
                <span className="form-icon">📋</span>
                {currentContent.otherDetails}
              </h3>
              <div className="input-grid">
                <div className="input-group">
                  <label>{currentContent.assistance}</label>
                  <textarea
                    rows="2"
                    value={formData.otherDetails.assistance}
                    onChange={(e) => handleInputChange('otherDetails', 'assistance', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.previousExperience}</label>
                  <textarea
                    rows="2"
                    value={formData.otherDetails.previousExperience}
                    onChange={(e) => handleInputChange('otherDetails', 'previousExperience', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.franchisingExperience}</label>
                  <textarea
                    rows="2"
                    value={formData.otherDetails.franchisingExperience}
                    onChange={(e) => handleInputChange('otherDetails', 'franchisingExperience', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>{currentContent.references}</label>
                  <textarea
                    rows="2"
                    value={formData.otherDetails.references}
                    onChange={(e) => handleInputChange('otherDetails', 'references', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="disclaimer-box">
              <div className="disclaimer-icon">⚠️</div>
              <p>{currentContent.disclaimer}</p>
            </div>

            {/* Form Actions */}
                <button type="submit" disabled={isLoading}
                className={`w-full py-4 cursor-pointer rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 transform active:scale-[0.98] transition-all
                 ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110'}`}
              >
                {isLoading ? "Submitting..." : currentContent.submit}
              </button>
          
          </form>
        </div>
      </div>

    </div>
  );
};

export default Puc;