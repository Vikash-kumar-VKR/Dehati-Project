import React from 'react';
import { CheckCircle, Search, Droplets, Thermometer, Microscope, ShieldCheck, Award } from 'lucide-react';

const  QualityChecks = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100">
        
        {/* Header Section (Consistent with other pages) */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-500 py-16 px-6 text-center relative overflow-hidden text-white">
          <div className="absolute top-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full translate-x-10 translate-y-10"></div>
          
          <h1 className="text-3xl md:text-5xl font-bold mb-4 relative z-10">
            200+ क्वालिटी चेक (Quality Checks)
          </h1>
          <p className="text-amber-100 text-lg font-medium relative z-10 italic">
            "खेत से थाली तक, हर कदम पर कड़ी निगरानी"
          </p>
        </div>

        {/* 200+ Checks Content Body */}
        <div className="p-6 md:p-12 space-y-20">
          
          {/* Main Content Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
                {/* Visual Badge */}
                <div className="bg-amber-600 w-32 h-32 rounded-full flex items-center justify-center text-white flex-col border-8 border-amber-100 shadow-2xl transform hover:scale-110 transition-transform cursor-default">
                    <span className="text-3xl font-black">200+</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Checks</span>
                </div>
                <div className="mt-8 space-y-6">
                  <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                    हम सिर्फ बेचते नहीं, <br />
                    <span className="text-amber-600">शुद्धता सुनिश्चित</span> करते हैं
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    "देहाती" में हम जानते हैं कि आपके परिवार की सेहत सर्वोपरि है। इसीलिए हमारे उत्पाद लैब में <span className="font-bold text-gray-800">200 से अधिक प्रकार के परीक्षणों</span> से गुजरते हैं। हम यह सुनिश्चित करते हैं कि किसी भी चरण में मिलावट या हानिकारक तत्वों की कोई गुंजाइश न रहे।
                  </p>
                </div>
            </div>

            {/* Icons Grid for Key Tests */}
            <div className="grid grid-cols-2 gap-4">
               {[
                 { icon: <Droplets className="text-blue-500" />, title: "नमी की जाँच", desc: "फफूंद से बचाव के लिए" },
                 { icon: <Microscope className="text-purple-500" />, title: "सूक्ष्मजीव टेस्ट", desc: "बैक्टीरिया मुक्त शुद्धता" },
                 { icon: <Thermometer className="text-red-500" />, title: "कोल्ड प्रोसेसिंग", desc: "प्राकृतिक तेल बचाने के लिए" },
                 { icon: <ShieldCheck className="text-green-500" />, title: "पेस्टिसाइड फ्री", desc: "हानिकारक रसायनों की जाँच" }
               ].map((item, idx) => (
                 <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-lg transition-all">
                    <div className="mb-3">{item.icon}</div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Detailed Checks Breakdown (Table-like View) */}
          <section className="bg-gray-900 text-white rounded-3xl p-8 md:p-12 shadow-inner overflow-hidden relative">
             <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-10 flex items-center gap-2">
                  <Search className="text-amber-500" /> हमारी कड़ाई - 3 चरणों में जाँच
                </h3>
                
                <div className="space-y-8">
                  {/* Step 1 */}
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                       <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center font-bold text-sm">1</div>
                       <div className="w-0.5 h-full bg-amber-600/30 my-2"></div>
                    </div>
                    <div>
                      <h4 className="text-amber-500 font-bold text-lg mb-2">कच्चा माल (Raw Materials)</h4>
                      <p className="text-sm text-gray-400">खेत से माल उठाते समय ही मिट्टी की गुणवत्ता और बीज की शुद्धता की जाँच की जाती है।</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                       <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center font-bold text-sm">2</div>
                       <div className="w-0.5 h-full bg-amber-600/30 my-2"></div>
                    </div>
                    <div>
                      <h4 className="text-amber-500 font-bold text-lg mb-2">प्रोसेसिंग (In-Process)</h4>
                      <p className="text-sm text-gray-400">सफाई, ग्रेडिंग और पिसाई के दौरान तापमान और स्वच्छता के 150+ मानकों की जाँच होती है।</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                       <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center font-bold text-sm">3</div>
                    </div>
                    <div>
                      <h4 className="text-amber-500 font-bold text-lg mb-2">पैकेजिंग (Final Dispatch)</h4>
                      <p className="text-sm text-gray-400">हवा और नमी से बचाव के लिए वैक्यूम सीलिंग और फाइनल वजन की सटीक जाँच।</p>
                    </div>
                  </div>
                </div>
             </div>
             <Award className="absolute -bottom-10 -right-10 text-white/5 w-72 h-72" />
          </section>

          {/* Quality Badge Section */}
          <div className="text-center bg-amber-50 rounded-3xl p-8 border-2 border-amber-200 border-dashed">
            <h3 className="text-xl font-bold text-amber-900 mb-4">"हम वही खिलाते हैं, जो हम स्वयं खाते हैं।"</h3>
            <div className="flex flex-wrap justify-center gap-6">
               <span className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm"><CheckCircle className="text-green-500 w-4" /> धातु जाँच (Metal Tested)</span>
               <span className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm"><CheckCircle className="text-green-500 w-4" /> नो-प्रिजर्वेटिव (No Preservatives)</span>
               <span className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm"><CheckCircle className="text-green-500 w-4" /> हैंड-पिक्ड (Hand Picked)</span>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="text-center pt-8">
             <button className="bg-amber-600 hover:bg-amber-700 text-white px-12 py-4 rounded-full font-black text-lg transition-all shadow-xl hover:shadow-none transform active:scale-95 flex items-center gap-3 mx-auto">
                <ShieldCheck size={24} /> शुद्धता का अनुभव करें
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default QualityChecks;