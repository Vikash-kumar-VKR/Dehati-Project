import React, { useState } from 'react'

const LanguageChangeBtn = () => {
      const [language, setLanguage] = useState("en"); // 'en' or 'hi'
  return (
   <>
    {/* ================= LANGUAGE SWITCHER ================= */}
       <div className="flex right-0  top-20 m-10  fixed z-20">
          <div className="flex bg-white rounded-full p-1 shadow-lg">
            <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'en'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-600 hover:text-blue-600'}`} onClick={() => setLanguage('en')}
            >
              🇬🇧 English
            </button>
            <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${language === 'hi'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
              : 'text-gray-600 hover:text-green-600'}`}
              onClick={() => setLanguage('hi')}  > 🇮🇳 हिंदी
            </button>
          </div>
        </div>

   </>
  )
}

export default LanguageChangeBtn
