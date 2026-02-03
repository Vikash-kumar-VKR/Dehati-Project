import React, { useState } from 'react';

const Faqs = () => {

  const [openIndex, setOpenIndex] = useState(null);


  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  const faqData = [
    {
      question: "क्या मैं अपना पुराना या बंद (Inactive) 'देहाती' खाता फिर से चालू कर सकता हूँ?",
      answer: "हाँ, बिल्कुल! आप अपने पुराने मोबाइल नंबर या ईमेल और पासवर्ड के साथ बस लॉग इन करें। यदि आप पासवर्ड भूल गए हैं, तो 'Forget Password' पर क्लिक करें। अगर फिर भी दिक्कत हो, तो हमारी सपोर्ट टीम से संपर्क करें।"
    },
    {
      question: "क्या मुझे हर बार लॉग इन करते समय अपना मोबाइल नंबर या ईमेल सत्यापित (Verify) करना होगा?",
      answer: "नहीं, आपको हर बार ऐसा करने की ज़रूरत नहीं है। सत्यापन (OTP) केवल तब माँगा जाता है जब आप किसी नए डिवाइस से लॉग इन करते हैं या बहुत दिनों बाद वापस आते हैं।"
    },
    {
      question: "मैं 'देहाती' ऐप पर अपने मोबाइल नंबर का उपयोग करके लॉग इन कैसे कर सकता हूँ?",
      answer: "यह बहुत आसान है। लॉगिन पेज पर अपना मोबाइल नंबर डालें और 'Get OTP' पर क्लिक करें। आपके फोन पर एक कोड आएगा, उसे दर्ज करें और आप लॉग इन हो जाएंगे।"
    },
    {
      question: "मुझे 'Maximum attempts exceeded' (अधिकतम प्रयास सीमा समाप्त) का एरर मिल रहा है। अब मैं क्या करूँ?",
      answer: "सुरक्षा कारणों से, यदि आप कई बार गलत कोड डालते हैं तो खाता कुछ समय के लिए लॉक हो जाता है। कृपया 15-30 मिनट इंतज़ार करें और फिर कोशिश करें, या अपना पासवर्ड रीसेट करें।"
    },
    {
      question: "क्या मैं साइन अप करने के लिए अपनी ऑफिस/कॉरपोरेट ईमेल आईडी का उपयोग कर सकता हूँ?",
      answer: "हाँ, आप कर सकते हैं। लेकिन हम सलाह देते हैं कि आप अपनी व्यक्तिगत (Personal) ईमेल आईडी का उपयोग करें, ताकि नौकरी बदलने पर भी आपका 'देहाती' खाता सुरक्षित रहे।"
    },
    {
      question: "मैं अपने 'देहाती' खाते में नया डिलीवरी पता (Address) कैसे जोड़ूँ?",
      answer: "लॉग इन करने के बाद, 'My Account' में जाएं और 'Saved Addresses' पर क्लिक करें। वहाँ आपको 'Add New Address' का विकल्प मिलेगा। वहां अपनी जानकारी भरें और सेव करें।"
    },
    {
      question: "मैं अपने खाते से जुड़ी ईमेल आईडी कैसे बदल सकता हूँ?",
      answer: "इसके लिए 'Profile Settings' में जाएं, अपनी ईमेल के आगे 'Edit' बटन पर क्लिक करें। नया ईमेल डालें और उसे OTP के ज़रिए सत्यापित करें।"
    },
    {
      question: "मैं अपना 'देहाती' खाता कैसे बंद (Deactivate) कर सकता हूँ?",
      answer: "हमें आपको जाते हुए देखकर दुख होगा। लेकिन यदि आप खाता बंद करना चाहते हैं, तो 'Account Settings' में सबसे नीचे 'Deactivate Account' का विकल्प चुनें या हमें ईमेल करें।"
    },
    {
      question: "अगर मैं वेबसाइट के माध्यम से लॉग इन नहीं कर पा रहा हूँ तो क्या करूँ?",
      answer: "सबसे पहले अपना इंटरनेट चेक करें। आप अपने ब्राउज़र की 'Cache' हिस्ट्री क्लियर कर सकते हैं या किसी दूसरे ब्राउज़र (जैसे Chrome) का उपयोग कर सकते हैं। यदि समस्या बनी रहे, तो हमारा ऐप इस्तेमाल करके देखें।"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-r mb-5 rounded-t-2xl from-amber-600 to-orange-500 py-16 px-6 text-center relative overflow-hidden text-white">
          <div className="absolute top-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full translate-x-10 translate-y-10"></div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 relative z-10">
            अक्सर पूछे जाने वाले सवाल
          </h1>
          <p className="text-amber-100 text-lg font-medium relative z-10">
            आपकी हर उलझन का सरल समाधान - "देहाती" सपोर्ट
          </p>
        </div>



        {/* Accordion Container */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className={`bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'shadow-lg ring-2 ring-amber-500/20 border-amber-500' : 'hover:shadow-md'}`}>
              <button onClick={() => toggleFAQ(index)} className="w-full text-left px-6 py-5 focus:outline-none flex justify-between items-center bg-white">
                <span className={`text-lg font-medium transition-colors duration-200 ${openIndex === index ? 'text-amber-700' : 'text-gray-800'}`}>
                  {item.question}
                </span>

                {/* Icon (Plus/Minus) */}
                <div className={`ml-4 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200 ${openIndex === index ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-400'}`}>
                  {openIndex === index ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg> // Minus Icon
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg> // Plus Icon
                  )}
                </div>
              </button>

              {/* Answer Body (Animated) */}
              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-gray-50/50">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Contact */}
        <div className="mt-12 text-center bg-amber-50 rounded-2xl p-6 border border-amber-100">
          <p className="text-gray-700 font-medium mb-3"> क्या आपको अपने सवाल का जवाब नहीं मिला?</p>
          <a href="mailto:care.dehati@gmail.com" className="inline-flex items-center text-amber-700 font-bold hover:underline">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            care.dehati@gmail.com
          </a>
        </div>

      </div>
    </div>
  )
}

export default Faqs