import React from 'react';

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-700">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-500 text-white py-16 px-4 sm:px-6 lg:px-8 shadow-lg">
        <div className="max-w-4xl mx-auto text-center">
          {/* <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-emerald-200" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm-1.5 6a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm-1 5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm5-2a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" clipRule="evenodd" />
            </svg>
          </div> */}
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            कुकी नीति (Cookie Policy)
          </h1>
          <p className="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto">
            हम आपके अनुभव को बेहतर बनाने के लिए कुकीज़ का उपयोग कैसे करते हैं।
          </p>
          <div className="mt-6 inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 text-sm font-medium">
            अंतिम अपडेट: 15 दिसंबर, 2025
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-20 relative z-10">
        
        {/* Intro Card */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-10 mb-8 border-t-4 border-emerald-500">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">कुकीज़ क्या हैं? (What are Cookies?)</h2>
          <p className="mb-4 leading-relaxed text-gray-600">
            कुकीज़ छोटी टेक्स्ट फ़ाइलें होती हैं जो आपके कंप्यूटर, मोबाइल या अन्य डिवाइस पर तब रखी जाती हैं जब आप किसी वेबसाइट पर जाते हैं। इनका उपयोग व्यापक रूप से वेबसाइटों को काम करने, या अधिक कुशलता से काम करने के साथ-साथ साइट के मालिकों को जानकारी प्रदान करने के लिए किया जाता है।
          </p>
          <p className="leading-relaxed text-gray-600">
            Dehati में, हम कुकीज़ का उपयोग आपके खरीदारी अनुभव (Shopping Experience) को बढ़ाने और हमारी सेवाओं को बेहतर बनाने के लिए करते हैं।
          </p>
        </div>

        {/* Types of Cookies Grid */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">हम किस प्रकार की कुकीज़ का उपयोग करते हैं?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Card 1: Essential */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">अत्यंत आवश्यक कुकीज़</h3>
            <p className="text-sm text-gray-600">
              ये कुकीज़ वेबसाइट के ठीक से काम करने के लिए ज़रूरी हैं। इनके बिना, आप सुरक्षित क्षेत्रों में लॉग इन नहीं कर सकते या अपनी कार्ट (Shopping Cart) में आइटम नहीं जोड़ सकते।
            </p>
          </div>

          {/* Card 2: Performance */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">प्रदर्शन और विश्लेषण</h3>
            <p className="text-sm text-gray-600">
              ये कुकीज़ हमें यह समझने में मदद करती हैं कि आगंतुक वेबसाइट के साथ कैसे इंटरैक्ट करते हैं। यह हमें वेबसाइट की संरचना और सामग्री को बेहतर बनाने में मदद करता है।
            </p>
          </div>

          {/* Card 3: Functional */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">कार्यात्मक कुकीज़ (Functional)</h3>
            <p className="text-sm text-gray-600">
              ये वेबसाइट को आपके द्वारा चुने गए विकल्पों (जैसे आपका उपयोगकर्ता नाम, भाषा या वह क्षेत्र जिसमें आप हैं) को याद रखने की अनुमति देती हैं।
            </p>
          </div>

          {/* Card 4: Targeting */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">विज्ञापन कुकीज़</h3>
            <p className="text-sm text-gray-600">
              इनका उपयोग आपके और आपकी रुचियों के लिए अधिक प्रासंगिक विज्ञापन देने के लिए किया जाता है। वे विज्ञापन अभियान की प्रभावशीलता को मापने में भी मदद करते हैं।
            </p>
          </div>
        </div>

        {/* Managing Cookies Section */}
        <div className="bg-gray-800 text-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">कुकीज़ का प्रबंधन कैसे करें?</h2>
          <p className="mb-4 text-gray-300">
            आप अपनी ब्राउज़र सेटिंग के माध्यम से कुकीज़ को नियंत्रित और/या हटा सकते हैं। आप अपने कंप्यूटर पर पहले से मौजूद सभी कुकीज़ को हटा सकते हैं और आप अधिकांश ब्राउज़रों को उन्हें रखने से रोकने के लिए सेट कर सकते हैं।
          </p>
          <div className="bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-300 mb-2">
              <strong>कृपया ध्यान दें:</strong> यदि आप कुकीज़ को ब्लॉक करते हैं, तो हमारी वेबसाइट के कुछ हिस्से (जैसे शॉपिंग कार्ट) ठीक से काम नहीं कर सकते हैं।
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center py-8">
           <h3 className="text-xl font-bold text-gray-800 mb-2">और सवाल हैं?</h3>
           <p className="text-gray-600 mb-4">हमारी टीम आपकी मदद के लिए हमेशा तैयार है।</p>
           <a 
            href="mailto:care.dehati@gmail.com" 
            className="text-emerald-600 font-bold hover:text-emerald-800 underline transition-colors"
          >
            care.dehati@gmail.com
          </a>
        </div>

      </div>

      {/* Footer Copyright */}
      <div className="text-center py-6 text-gray-400 text-sm border-t border-gray-200">
        &copy; 2025 Dehati. All rights reserved.
      </div>
    </div>
  )
}

export default CookiePolicy