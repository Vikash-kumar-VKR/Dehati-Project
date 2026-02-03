import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you use react-router for navigation

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-10  lg:px-8">

      {/* Main Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden">

        {/* Header Section with Background Pattern */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-500 py-12 px-6 text-center relative">
          {/* Optional decorative circle */}
          <div className="absolute top-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full translate-x-10 translate-y-10"></div>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-wide">
            नियम और शर्तें (Terms & Conditions)
          </h1>
          <p className="text-amber-100 text-lg font-medium">
            पारदर्शिता और विश्वास - "देहाती" का वादा
          </p>
        </div>

        {/* Content Body */}
        <div className="p-8 md:p-12 space-y-10 text-gray-700">

          {/* Intro Text */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
            <p className="text-gray-800 italic">
              "देहाती" (Dehati) में, हम अपने ग्राहकों के साथ विश्वास बनाए रखने के लिए पारदर्शिता और सरलता को प्राथमिकता देते हैं। हमारी सभी नीतियां स्पष्ट हैं ताकि आप बिना किसी चिंता के खरीदारी कर सकें।
            </p>
          </div>

          {/* Section 1: Consumer Protection */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-amber-100 text-amber-600 w-8 h-8 flex items-center justify-center rounded-full mr-3 text-sm">1</span>
              अनिवार्य जानकारी (Mandatory Disclosures)
            </h2>
            <div className="space-y-4 ml-2 md:ml-11">

              <div className="group">
                <h3 className="font-semibold text-gray-900 mb-1">शिकायत निवारण (Complaints)</h3>
                <p className="text-sm leading-relaxed">
                  हम आपकी किसी भी शिकायत को <span className="font-medium text-amber-700">48 घंटे</span> के भीतर स्वीकार करेंगे और <span className="font-medium text-amber-700">एक महीने</span> के भीतर उसका समाधान करेंगे।
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="bg-gray-50 p-4 rounded-xl hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-gray-900 mb-2">उत्पाद की जानकारी (Product Specifics)</h3>
                  <ul className="list-disc list-inside text-sm space-y-1 text-gray-600">
                    <li>सभी शुल्कों (GST, शिपिंग) के साथ कुल कीमत एक साथ दिखेगी।</li>
                    <li>उत्पाद किस देश में बना है (Country of Origin) यह स्पष्ट लिखा होगा।</li>
                    <li>निर्माण और "Best Before" तारीख (यदि लागू हो) दी जाएगी।</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-gray-900 mb-2">नीतियां (Policies)</h3>
                  <ul className="list-disc list-inside text-sm space-y-1 text-gray-600">
                    <li>रिटर्न, रिफंड और एक्सचेंज के नियम साफ़ और आसान होंगे।</li>
                    <li>ऑर्डर कैंसिल करने पर हम आपसे कोई अनुचित चार्ज नहीं लेंगे।</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold text-gray-900 mb-1">सहमति और निष्पक्षता (Consent & Fairness)</h3>
                <p className="text-sm text-gray-600">
                  हम आपसे खरीदारी के लिए स्पष्ट सहमति लेंगे (कोई पहले से टिक किया हुआ चेकबॉक्स नहीं होगा)। हम किसी भी तरह की गलत व्यापार प्रथाओं (जैसे नकली समीक्षा या कीमतों में हेराफेरी) में शामिल नहीं होते हैं।
                </p>
              </div>
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* Section 2: Key Clauses */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="bg-amber-100 text-amber-600 w-8 h-8 flex items-center justify-center rounded-full mr-3 text-sm">2</span>
              मुख्य नियम (Key Clauses)
            </h2>

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 ml-2 md:ml-11">

              {/* Card Style Clause Items */}
              <div className="flex flex-col">
                <span className="font-bold text-gray-800 mb-1">योग्यता (Eligibility)</span>
                <p className="text-sm text-gray-600">हमारी सेवा का उपयोग केवल 18 वर्ष या उससे अधिक आयु के व्यक्ति ही कर सकते हैं।</p>
              </div>

              <div className="flex flex-col">
                <span className="font-bold text-gray-800 mb-1">उत्पाद जानकारी (Accuracy)</span>
                <p className="text-sm text-gray-600">हम सटीक फोटो देने की कोशिश करते हैं, लेकिन स्क्रीन के कारण रंग में थोड़ा अंतर हो सकता है।</p>
              </div>

              <div className="flex flex-col">
                <span className="font-bold text-gray-800 mb-1">भुगतान (Payment Terms)</span>
                <p className="text-sm text-gray-600">हम UPI, CoD, और कार्ड स्वीकार करते हैं। सामान भेजने से पहले भुगतान (Prepaid के लिए) स्पष्ट होना चाहिए।</p>
              </div>

              <div className="flex flex-col">
                <span className="font-bold text-gray-800 mb-1">शिपिंग (Shipping)</span>
                <p className="text-sm text-gray-600">डिलीवरी का समय अनुमानित है। प्राकृतिक आपदाओं या अन्य कारणों से देरी हो सकती है।</p>
              </div>

              <div className="flex flex-col">
                <span className="font-bold text-gray-800 mb-1">बौद्धिक संपदा (Intellectual Property)</span>
                <p className="text-sm text-gray-600">हमारा लोगो, डिज़ाइन और सामग्री "देहाती" की संपत्ति है। अनुमति के बिना इनका उपयोग न करें।</p>
              </div>

              <div className="flex flex-col">
                <span className="font-bold text-gray-800 mb-1">विवाद समाधान (Disputes)</span>
                <p className="text-sm text-gray-600">किसी भी कानूनी विवाद के समाधान हेतु हमारा न्यायिक क्षेत्राधिकार क्रमशः उच्च न्यायालय कोलकाता, उच्च न्यायालय पटना और उच्च न्यायालय रांची होगा।</p>
              </div>

            </div>
          </section>
          {/* Section: Changes */}
         
            <div className="bg-blue-50 border  border-blue-100 rounded-xl p-6 mb-8 text-center">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Intellectual Property Notice</h3>
              <p className="text-blue-800 ">
                All products, designs, and content displayed on this platform are protected under the Intellectual
                Property Rights (IPR) of India and are in compliance with the international standards set by the World
                Intellectual Property Organization (WIPO). We strictly adhere to the benchmarks of the International Property
                Rights Index (IPRI) to ensure the highest level of protection for our innovations and brand assets.
              </p>
            </div>

            {/* Footer Contact Section */}
            <div className="mt-10 bg-gray-900 rounded-2xl md:p-8 py-5 text-center">
              <h3 className="text-white text-lg font-semibold mb-2">क्या आपके कोई और सवाल हैं?</h3>
              <p className="text-gray-400 text-sm mb-6">हम आपकी सहायता के लिए यहाँ हैं। हमें ईमेल करें:</p>

              <a href="mailto:care.dehati@gmail.com" className="inline-flex items-center justify-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="font-bold tracking-wide">care.dehati@gmail.com</span>
              </a>

              <div className="mt-8 text-gray-500 text-xs">
                <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
                <span className="mx-2">•</span>
                <span>&copy; {new Date().getFullYear()} Dehati. All rights reserved.</span>
              </div>
            </div>

          </div>
        </div>
      </div>
      )
}

      export default TermsConditions