import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-700">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-700 relative text-white py-16 px-4 sm:px-6 lg:px-8 shadow-lg">
        <div className="absolute top-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full translate-x-10 translate-y-10"></div>

        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            गोपनीयता नीति (Privacy Policy)
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            आपकी गोपनीयता हमारे लिए महत्वपूर्ण है। जानें कि हम आपके डेटा को कैसे सुरक्षित रखते हैं।
          </p>
          <div className="mt-6 inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 text-sm font-medium">
            अंतिम अपडेट: 15 दिसंबर, 2025
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-20 relative z-10">

        {/* Intro Card */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-10 mb-8 border-t-4 border-blue-600">
          <p className="mb-4 leading-relaxed">
            यह गोपनीयता नीति बताती है कि जब आप हमारी सेवा (Service) का उपयोग करते हैं तो हम आपकी जानकारी कैसे एकत्र करते हैं, उसका उपयोग कैसे करते हैं और उसे साझा कैसे करते हैं। यह आपको आपके गोपनीयता अधिकारों के बारे में भी बताती है।
          </p>
          <p className="leading-relaxed">
            हम आपके व्यक्तिगत डेटा का उपयोग सेवा प्रदान करने और उसे बेहतर बनाने के लिए करते हैं। हमारी सेवा का उपयोग करके, आप इस नीति के अनुसार जानकारी के संग्रह और उपयोग के लिए सहमत हैं।
          </p>
        </div>

        {/* Section: Definitions */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">#</span>
            व्याख्या और परिभाषाएँ (Interpretation and Definitions)
          </h2>
          <div className="space-y-4 text-sm md:text-base">
            <p><strong>खाता (Account):</strong> हमारी सेवा तक पहुँचने के लिए आपके लिए बनाया गया एक अनूठा खाता।</p>
            <p><strong>कंपनी (Company):</strong> इस समझौते में "कंपनी", "हम" या "हमारा" का तात्पर्य <strong>Dehati, पाटलिपुत्र, पटना, बिहार</strong> से है।</p>
            <p><strong>कुकीज़ (Cookies):</strong> वेबसाइट द्वारा आपके डिवाइस पर रखी गई छोटी फाइलें जो आपके ब्राउज़िंग इतिहास का विवरण रखती हैं।</p>
            <p><strong>देश (Country):</strong> बिहार, भारत।</p>
            <p><strong>डिवाइस (Device):</strong> कोई भी उपकरण जो सेवा तक पहुँच सकता है, जैसे कंप्यूटर, मोबाइल या टैबलेट।</p>
            <p><strong>व्यक्तिगत डेटा (Personal Data):</strong> कोई भी जानकारी जो किसी पहचाने गए या पहचाने जाने योग्य व्यक्ति से संबंधित है।</p>
            <p><strong>सेवा (Service):</strong> वेबसाइट (Dehati.com) को संदर्भित करता है।</p>
          </div>
        </div>

        {/* Section: Data Collection */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-green-100 text-green-600 p-2 rounded-lg mr-3">@</span>
            डेटा का संग्रह और उपयोग
          </h2>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">व्यक्तिगत डेटा</h3>
          <p className="mb-4">
            हमारी सेवा का उपयोग करते समय, हम आपसे कुछ व्यक्तिगत रूप से पहचान योग्य जानकारी प्रदान करने के लिए कह सकते हैं, जिसमें शामिल हो सकते हैं:
          </p>
          <ul className="list-disc list-inside bg-gray-50 p-4 rounded-lg mb-4 space-y-2 border border-gray-200">
            <li>ईमेल पता (Email Address)</li>
            <li>उपयोग डेटा (Usage Data) - जैसे कि IP पता, ब्राउज़र प्रकार, विज़िट की तारीख और समय।</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-800 mb-2">कुकीज़ और ट्रैकिंग</h3>
          <p>
            हम अपनी सेवा पर गतिविधि को ट्रैक करने के लिए कुकीज़ और बीकन का उपयोग करते हैं। हम <strong>Session Cookies</strong> (सेवा चलाने के लिए आवश्यक) और <strong>Persistent Cookies</strong> (लॉगिन विवरण याद रखने के लिए) का उपयोग करते हैं।
          </p>
        </div>

        {/* Section: Use of Data */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-purple-100 text-purple-600 p-2 rounded-lg mr-3">?</span>
            हम आपके डेटा का उपयोग कैसे करते हैं
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "सेवा प्रदान करने और बनाए रखने के लिए।",
              "आपके खाते (Account) का प्रबंधन करने के लिए।",
              "खरीद अनुबंध (Purchase Contract) के प्रदर्शन के लिए।",
              "आपको अपडेट और विशेष ऑफ़र के लिए संपर्क करने के लिए।",
              "आपकी और हमारी सुरक्षा के लिए।",
              "व्यावसायिक हस्तांतरण (Business Transfers) के मूल्यांकन के लिए।"
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <svg className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section: Data Retention & Transfer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h3 className="text-xl font-bold text-gray-900 mb-3">डेटा प्रतिधारण (Retention)</h3>
            <p className="text-sm leading-relaxed">
              कंपनी आपके व्यक्तिगत डेटा को केवल तब तक बनाए रखेगी जब तक कि इस गोपनीयता नीति में निर्धारित उद्देश्यों के लिए आवश्यक हो। हम कानूनी दायित्वों का पालन करने के लिए भी डेटा सुरक्षित रखेंगे।
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h3 className="text-xl font-bold text-gray-900 mb-3">डेटा स्थानांतरण (Transfer)</h3>
            <p className="text-sm leading-relaxed">
              आपकी जानकारी — व्यक्तिगत डेटा सहित — आपके राज्य या देश के बाहर स्थित कंप्यूटरों पर स्थानांतरित की जा सकती है जहाँ डेटा सुरक्षा कानून भिन्न हो सकते हैं।
            </p>
          </div>
        </div>

        {/* Section: Delete Data */}
        <div className="bg-red-50 border border-red-100 rounded-xl shadow-sm p-6 md:p-8 mb-6">
          <h2 className="text-2xl font-bold text-red-700 mb-3">अपना व्यक्तिगत डेटा हटाएं</h2>
          <p className="mb-4 text-gray-800">
            आपको हमारे द्वारा एकत्र किए गए व्यक्तिगत डेटा को हटाने या हटाने में सहायता का अनुरोध करने का अधिकार है। आप अपने खाते की सेटिंग में जाकर अपनी जानकारी अपडेट या डिलीट कर सकते हैं।
          </p>
          <p className="text-sm text-red-600 font-medium">
            नोट: कानूनी बाध्यता के कारण हमें कुछ जानकारी बनाए रखने की आवश्यकता हो सकती है।
          </p>
        </div>

        {/* Section: Disclosure */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">डेटा का प्रकटीकरण (Disclosure)</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-yellow-400 pl-4">
              <h4 className="font-bold text-gray-800">व्यापारिक लेनदेन</h4>
              <p className="text-sm">यदि कंपनी विलय, अधिग्रहण या संपत्ति की बिक्री में शामिल है, तो आपका डेटा स्थानांतरित किया जा सकता है।</p>
            </div>
            <div className="border-l-4 border-yellow-400 pl-4">
              <h4 className="font-bold text-gray-800">कानून प्रवर्तन</h4>
              <p className="text-sm">यदि कानून द्वारा या सार्वजनिक अधिकारियों (जैसे अदालत) के वैध अनुरोधों के जवाब में आवश्यक हो, तो हम डेटा का खुलासा कर सकते हैं।</p>
            </div>
          </div>
        </div>

        {/* Section: Children & Links */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6 hover:shadow-md transition-shadow duration-300">
          <h3 className="text-lg font-bold text-gray-900 mb-2">बच्चों की गोपनीयता</h3>
          <p className="mb-4 text-sm">
            हमारी सेवा 13 वर्ष से कम आयु के किसी भी व्यक्ति को संबोधित नहीं करती है। हम जानबूझकर 13 वर्ष से कम आयु के बच्चों से डेटा एकत्र नहीं करते हैं।
          </p>
          <hr className="my-4 border-gray-100" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">अन्य वेबसाइटों के लिंक</h3>
          <p className="text-sm">
            हमारी सेवा में अन्य वेबसाइटों के लिंक हो सकते हैं जो हमारे द्वारा संचालित नहीं हैं। हम आपको सलाह देते हैं कि आप जिस भी साइट पर जाएं, उसकी गोपनीयता नीति की समीक्षा करें।
          </p>
        </div>

        {/* Section: Changes */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8 text-center">
          <h3 className="text-lg font-bold text-blue-900 mb-2">गोपनीयता नीति में बदलाव</h3>
          <p className="text-blue-800 text-sm">
            हम समय-समय पर अपनी गोपनीयता नीति को अपडेट कर सकते हैं। हम इस पृष्ठ पर नई गोपनीयता नीति पोस्ट करके आपको किसी भी बदलाव के बारे में सूचित करेंगे।
          </p>
        </div>

        {/* Contact Section */}
        <div className="bg-gray-900 text-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">संपर्क करें (Contact Us)</h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            यदि आपके पास इस गोपनीयता नीति के बारे में कोई प्रश्न हैं, तो आप हमसे संपर्क कर सकते हैं:
          </p>
          <a
            href="mailto:care.dehati@gmail.com"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-100 md:py-4 md:text-lg transition-all duration-300 transform hover:scale-105"
          >
            care.dehati@gmail.com
          </a>
        </div>

      </div>






      {/* Section: Changes */}
      <div className='flex justify-center'>
        <div className="bg-blue-50 border w-2/3 border-blue-100 rounded-xl p-6 mb-8 text-center">
        <h3 className="text-xl font-bold text-blue-900 mb-2">Intellectual Property Notice</h3>
        <p className="text-blue-800 ">
          All products, designs, and content displayed on this platform are protected under the Intellectual
          Property Rights (IPR) of India and are in compliance with the international standards set by the World
          Intellectual Property Organization (WIPO). We strictly adhere to the benchmarks of the International Property
          Rights Index (IPRI) to ensure the highest level of protection for our innovations and brand assets.
        </p>
      </div>

      </div>




      {/* Footer Copyright */}
      <div className="text-center py-6 text-gray-400 text-sm">
        &copy; 2025 Dehati. All rights reserved.
      </div>
    </div>
  )
}

export default PrivacyPolicy