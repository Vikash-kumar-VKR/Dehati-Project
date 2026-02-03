import React, { useState } from 'react';
import { Leaf, FlaskConicalOff, HeartPulse, ShieldCheck, Sun, Info, ChevronRight, BookOpen, Sprout, Apple } from 'lucide-react';
import Lottie from 'lottie-react';
import careersimage from '../assets/Imaige/EnquiryImage.jpg'
import { useEffect } from 'react';
import backgroundLottie from '../../assets/lottie/backgroundAbouts1.json'
import backgroundLottie2 from '../../assets/lottie/backgroundAbouts.json'
import backgroundLottie3 from '../../assets/lottie/background3.json'
const Know_your_Food = () => {
  const [language, setLanguage] = useState('hi'); // Default to Hindi
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const hindiContent = (
    <>

      {/* Hero Section Enhanced */}
      <div className={`relative rounded-3xl p-8 text-white shadow-2xl mb-12 bg-cover bg-center flex flex-col justify-center items-center overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${careersimage})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/30 to-emerald-900/20"></div>
        <div className="relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center mb-4 bg-green-100/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <BookOpen className="w-5 h-5 mr-2" />

          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-300 to-emerald-100">
            अपने भोजन को जाने
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-emerald-300 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-green-100 mb-6 font-semibold leading-relaxed drop-shadow-lg">
            "शरीर को स्वस्थ, मन को मजबूत और आत्मा को पवित्र एवं निर्मल बनाए, ऐसे भोजन का ही चयन करना चाहिए।"
          </p>

        </div>
      </div>

      <div>
        <div className="flex items-center mb-6">
          <div className="bg-green-100 p-3 rounded-xl mr-4">
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-green-800">आहार</h2>
        </div>

        {/* 🔹 PARENT RELATIVE */}
        <div className="relative bg-gradient-to-r from-green-100 to-green-200 p-6 rounded-xl shadow-lg mb-8 overflow-hidden">

          {/* 🔹 LOTTIE BACKGROUND */}
          <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
            <Lottie animationData={backgroundLottie}
              loop autoplay className="w-full h-full"
            />
          </div>
          <p className="text-gray-700 leading-relaxed">
            आहार का अर्थ होता है- जो भी बाहर से भीतर लिया जाए; ग्रहण किया जाए। हमें भूख लगती है तो हम भोजन करते हैं। यानी आहार ग्रहण करते हैं। प्रत्येक जीव को जीवन-रक्षा के लिए आहार की आवश्यकता होती है। इस संसार में जो भी जीव हैं-मनुष्य, पशु-पक्षी, कीट-पतंगे या फिर पेड़-पौधे। सभी के अपने-अपने पेट हैं और सभी की अपनी-अपनी भूख। सभी को आहार चाहिए। मानव-निर्मित मशीनों को भी चलाने के लिए आहार (ऊर्जा) की ही आवश्यकता होती है। अर्थात् आहार तो चाहिए ही।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            शिशु जब तक माता के गर्भ में प्रवास करता है, तब तक माता के शरीर से उसे आहार की पूर्ति होती रहती है। जब वह बाहर आता है तो माता का स्तनपान करता है। बाद में उसे बकरी, गाय, भैंस का दूध दिया जाता है। थोड़ा और बड़ा होने पर उसे ठोस आहार, शर्करा, वसा, फल, सब्जियां आदि दी जाती हैं। इस प्रकार जैसे-जैसे बच्चा बड़ा होता है, उसकी खुराक भी बढ़ती जाती है और उसी के अनुरूप उसका शारीरिक निर्माण भी होता रहता है। पढ़ाई-लिखाई,
            खेलकूद, भाग-दौड़ आदि में जितनी
            शक्ति की उसे जरूरत महसूस होती है, उसी हिसाब से उसे भूख लगती है। उसी के अनुसार उसे दूध, चपाती, चावल, मोठा, फल, सब्ती आदि दी जाती हैं। बच्चा जब और बड़ा होता है तो उसके लिए उसके काम के अनुरूप भोजन की व्यवस्था होती है। यदि शारीरिक श्रम अधिक करना है तो अधिक प्रोटीनयुक्त भोजन उसे चाहिए। फल-सब्जी, विटामिन और खनिज लवण की भी उचित व्यवस्था आवश्यक है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            भोजन के तत्त्वों से ही शरीर में जीवनी शक्ति का निर्माण होता है। उसी से मांस, रक्त, मज्जा, अस्थि तथा ओज आदि का निर्माण हुआ करता है। भोजन के अभाव में इन आवश्यक तत्त्वों का निर्माण यदि रुक जाए तो शरीर शीघ्र ही बीमार पड़ जाएगा। भोजन का उद्देश्य भूख को जैसे-तैसे शांत कर देना या फिर जिह्वा की परितृप्ति ही नहीं है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            भोजन का यह भी उद्देश्य नहीं है कि उससे केवल हमारा शरीर ही मोटा और शक्तिशाली हो। अपितु हम भोजन इसलिए ग्रहण करते हैं कि उससे हमारे स्थूल शरीर के पोषण के साथ-साथ हमारे मानसिक और आध्यात्मिक स्वास्थ्य में भी वृद्धि हो। शरीर, मन और आत्मा के स्वस्थ रहने पर ही हम पूरी तरह से स्वस्थ रह सकते हैं। अतः जो भोजन शरीर को स्वस्थ, मन को मजबूत और आत्मा को पवित्र एवं निर्मल बनाए, ऐसे भोजन का ही चयन किया जाना चाहिए।
          </p>


        </div>


      </div>
      <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-800 flex items-center mb-4">
          <FlaskConicalOff className="mr-2" /> आहार-विशेषज्ञों का शाकाहार का सुझाव
        </h2>
        <p className="text-gray-700 leading-relaxed">
          शाकाहार, चित्तवृत्ति यानी मूड को भी ठीक रखने वाला या फिर बिगड़े मूड को भी सुधारने में सक्षम है। आजकल बड़े, प्रतिष्ठित अस्पतालों में डायटीशियंस यानी आहार-विशेषज्ञों की सेवाएं प्रमुखता से ली जाने लगी हैं। आहार विशेषज्ञ स्वास्थ्य सुधारने के लिए रोगियों का उचित मार्गदर्शन करते हैं। इसके लिए वे शाकाहार अपनाने पर अधिक बल देते हैं। इस विषय पर शोध निरंतर जारी हैं। शोधकर्ताओं ने यह स्वीकार किया है कि अनेक प्रकार के आहार द्रव्यों के सेवन से मस्तिष्क के विकार जैसे मूड अच्छा न होना, उदासी रहना, आदि पर औषधि जैसा कार्य करते हैं।
        </p>

      </div>
      <div className="bg-blue-50 p-6 rounded-xl my-4">
        <p className="text-blue-800 font-semibold text-center text-xl">
          "हमारे भोजन में वे सभी पोषक तत्त्व होने चाहिए जो ऊर्जा के साथ-साथ संतुलन पैदा करते हैं।"
        </p>
      </div>

      <div className="relative bg-gradient-to-r from-green-100 to-green-200 p-6 rounded-xl shadow-lg mb-8 overflow-hidden">

        {/* 🔹 LOTTIE BACKGROUND */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <Lottie animationData={backgroundLottie2}
            loop autoplay className="w-full h-full"
          />
        </div>
                <div className="flex items-center mb-6">
          <div className="bg-purple-100 p-3 rounded-xl mr-4">
            <HeartPulse className="w-8 h-8 text-purple-600" />
          </div>
          <h2 className="text-3xl font-bold text-purple-800">कैसा हो हमारा आहार</h2>
        </div>


        <div className='bg-gradient-to-r from-purple-100 to-purple-200 p-6 rounded-xl shadow-lg mb-8'>
          <p className="text-gray-700 leading-relaxed">
            हमारा आहार कैसा हो, जिससे हमारा स्वास्थ्य बना रहे इसके लिए विश्व स्वास्थ्य संगठन ने स्वास्थ्य की संकल्पना को इस प्रकार परिभाषित किया है-
            'न सिर्फ़ बीमारी या अशक्तता का अभाव बल्कि संपूर्ण भौतिक, सामाजिक और मानसिक रूप से अच्छे रहन-सहन की दशा।'
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            पोषण ऐसा विज्ञान है जो प्रकृति एवं भोजन में पौष्टिक तत्त्वों के वितरण, उनके उपापचयी प्रभाव और अपर्याप्त खाना खाने के परिणामों से संबंधित है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            पर्याप्त मात्रा में पौष्टिक भोजन करने से सेहत अच्छी रहती है। पौष्टिक और पर्याप्त भोजन उसे माना जाता है जो शरीर की जरूरतों के अनुसार सभी पौष्टिक तत्त्व उपलब्ध कराता है। संतुलित आहार से उचित पोषण मिलता है जिससे आवश्यक और पौष्टिक तत्त्व सही व संतुलित रूप में शरीर को मिलते हैं। शारीरिक व मानसिक स्वास्थ्य के लिए ऐसा होना बहुत जरूरी है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            पौष्टिक तत्त्व भोजन में पाए い
            जाने वाले वे रामायनिक यौगिक हैं जो भोजन में अवशोषित होकर स्वास्थ्य को बेहतर बनाते हैं। आवश्यक पौष्टिक तत्त्वों में विटामिन, खनिज पदार्थ एमिनो अम्ल वमीय अम्ल और ऊर्जा के स्रोत के रूप में कुछ कार्बोहाइडेट शामिल है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            पौष्टिक तत्त्व आमतौर पर वृहत पौष्टिक तत्त्वों और सूक्ष्म पौष्टिक तत्वों में विभाजित किए जा सकते हैं। वृहत पौष्टिक तत्त्व आहार और ऊर्जा की आपूर्ति संगठित करने के साथ-साथ शरीर के विकास और उसके विभिन्न क्रियाकलापों के लिए जरूरी पौष्टिक तत्त्व बनाते हैं।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            कार्बोहाइड्रेट, वसा, प्रोटीन, सूक्ष्म खनिज तत्त्व और पानी वृहत पौष्टिक तत्त्व हैं। सूक्ष्म पोषक तत्त्वों में विटामिन (जो पानी और वसा दोनों में घुलनशील हैं) और आवश्यक सूक्ष्म खनिज तत्त्व शामिल होते हैं। इन पौष्टिक तत्त्वों की पर्याप्त आपूर्ति अच्छे स्वास्थ्य, कार्यात्मक दक्षता एवं उत्पादकता के लिए बुनियादी मूलभूत जरूरत है। इस प्रकार हमारे भोजन में वे सभी पोषक तत्त्व होने चाहिए जो ऊर्जा के साथ-साथ संतुलन पैदा करते हैं। इसमें चिकित्सा-विज्ञान द्वारा निर्धारित भोजन के प्रकार का स्वस्थ संतुलन होना चाहिए।
          </p>
        </div>
      </div>



      <div >
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-xl border border-yellow-200 mb-4">
          <p className="text-amber-800 font-bold text-2xl leading-relaxed text-center">
            "शाकाहार की यह विशेषता ही है कि हम अपनी रुचि और आर्थिक स्थिति के अनुसार पदार्थों का चयन कर शाकाहारी भोजन तैयार कर सकते हैं।"
          </p>
        </div>

        <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 relative p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-2xl font-semibold text-yellow-800 flex items-center mb-4">
            <ShieldCheck className="mr-2" /> स्वाभाविक आहार : शाकाहार
          </h2>


        {/* 🔹 LOTTIE BACKGROUND */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <Lottie animationData={backgroundLottie3}
            loop autoplay className="w-full h-full"
          />
        </div>
          <p className="text-gray-700 leading-relaxed">
            भारत में तो स्वाभाविक आहार शाकाहार को ही माना जाता रहा है। भारतमें जितने भी महापुरुष हुए हैं, लगभग सभी ने शाकाहारी भोजन के पक्ष में ही बात की है। शाकाहारी भोजन का पक्ष आज भी प्रबल है। और अब तो विश्व के चिकित्सकों ने यह साबित कर दिया है कि मनुष्य के लिए स्वाभाविक भोजन-शाकाहारी भोजन ही है। पाश्चात्य देशों के लोग भी शाकाहारी भोजन की उपयोगिता को स्वीकारने लगे हैं। आहार संपूर्ण जीवन को प्रभावित करने वाला एक महत्त्वपूर्ण तत्त्व है, जिसका व्यक्ति निर्माण से गहरा संबंध है। सृष्टि का नियम है कि जैसा बीज धरती में बोया जाता है, वैसा ही फल मिलता है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            शाकाहार केवल अन्न, फल, शाक तक ही सीमित नहीं है, इसका विराट् स्वरूप है। शाकाहार का तात्पर्य है-चारों ओर स्नेह, विश्वास का वातावरण बना कर प्रकृति के कण-कण को भयमुक्त करना। एक संतुलित सामाजिक प्रगति के लिए शाकाहार की अनिवार्यता है। चूंकि आहार के दो मुख्य प्रयोजन हैं, पहला-शरीर के
            धरती का सबसे शक्तिशाली जीव भी शाकाहारी है।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            लिए आवश्यक सभी तत्त्व उपलब्ध हों तथा दूसरा रक्त का अम्ल-प्रति अम्त संतुलन बना रहे। इस दृष्टि से शरीर को हृष्ट-पुष्ट बनाने के लिए शाकाहार-जिसमें फल, सब्ती, मेवे, अनाज आदि शामिल हैं-सर्वोत्तम आहार हैं। इनमें सभी प्रकार के विटामिंस और पौष्टिक तत्त्व पर्याप्त मात्रा में मौजूद हैं।
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            शाकाहार की यह विशेषता ही है कि हम अपनी रुचि और आर्थिक स्थिति के अनुसार पदार्थों का चयन कर शाकाहारी भोजन तैयार कर सकते हैं। शाकाहार सस्ता होने के साथ-साथ स्वादिष्ट, रोगप्रतिरोधक तथा शक्तिप्रद भी होता है। इनसे शारीरिक और मानसिक शक्ति व सहनशीलता प्राप्त होती है। अतः पोषक तत्त्व तो शाकाहार से ही प्राप्त किए जा सकते हैं। जब हमें सभी प्रकार के विटामिंस तथा पौष्टिक शाकाहारी पदार्थों और सूर्य की किरणों से प्राप्त हो सकते हैं तथा हमारे भोजन के उद्देश्य की पूर्ति शाकाहार से ही पूरी हो सकती है, यानी जब भोजन बिना किसी को दुःख दिए, कष्ट दिए हो सकता है तो पशुओं को काटना और मारना अनुचित ही है। जब फल, सब्तियां और अनाज हमारे लिए पूरी तरह से पौष्टिक हैं तो फिर क्या जरूरत है मूक पशुओं के प्राण हर लेने की? हम क्यों हिंसक व क्रूर बन कर लाखों-करोड़ों जीवों के प्रति हिंसात्मक रवैया अपनाकर मांसाहार के द्वारा अनेक रोगों को निमंत्रण दे रहे हैं।
          </p>
        </div>
      </div>

      <div className="bg-red-50 p-5 rounded-xl mb-4">
        <p className="text-red-700 font-semibold text-xl">
          "शाकाहारी भोजन करने वाले लोग निरोग तो रहते ही हैं, उनकी बुद्धि भी अपेक्षाकृत तीव्र होती है। साथ ही वे लंबी आयु वाले भी होते हैं।"
        </p>
      </div>
      <div className="bg-gradient-to-r from-red-100 to-red-200 p-6 rounded-xl shadow-lg mb-8">

        <h2 className="text-2xl font-semibold text-red-800 flex items-center mb-4">
          <Sun className="mr-2" /> शाकाहार ही क्यों
        </h2>
        <p className="text-gray-700 leading-relaxed">
          आधुनिक शोधकर्ताओं व वैज्ञानिकों की खोजों से यह साफ हो गया है कि शाकाहार अपनाने वाले लोग अधिक सहनशील, शक्तिशाली, परिश्रमी, अधिक चत्तन उठा सकने वाले तो होते ही हैं, साथ ही वे शांत स्वभाव के तथा प्रसन्न चित्त भी होते हैं। शाकाहारी लोग ज्यादा देर तक भूख पर काबू रखने वाले व लंबे उपवास रखने की क्षमता वाले भी होते हैं। यह तथ्य भी सामने आया है कि शाकाहारी भोजन करने वाले लोग निरोग तो रहते ही हैं, उनको बुद्धि भी अपेक्षाकृत तीव्र होती है। साथ ही वे लंबी आयु वाले भी होते हैं। इस वास्तविकता को नहीं झुठलाया जा सकता कि जो मनुष्य प्रकृति के विपरीत मांसाहार करते हैं, उन्हें भी कुछ न कुछ शाकाहारी पदार्थ मेने ही पड़ते हैं। क्योंकि मनुष्य के नए मांसाहार अपूर्ण व आयु क्षीण करने वाला आहार है। मांस का ती अपना कोई स्वाद भी नहीं होता। उसे तो स्वादिष्ट बनाया जाता है, इसीलिए उसमें तेज मसाले, चिकनाई आदि मिलाए जाते हैं।
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          जबकि शाकाहारी पदार्थों, दालें, अनाज, फल, सब्जियां आदि में अपना अलग स्वाद होता है और वे बिना किसी मसाले आदि के भी स्वाद से खाए जाते हैं। अतः कहा जा सकता है कि मनुष्य के उत्तम स्वास्थ्य के लिए शाकाहार से श्रेष्ठ कुछ नहीं। वर्तमान का हमारा रहन-सहन और आहार संबंधित त्रुटियों के चलते अच्छा स्वास्थ्य बनाए रखने के लिए शाकाहार को अपनाना अच्छा विकल्प है।
        </p>
      </div>

      <div className="bg-gradient-to-r from-indigo-100 to-indigo-200 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-indigo-800 flex items-center mb-4">
          <Info className="mr-2" /> अन्न ही सर्वश्रेष्ठ आहार है
        </h2>
        <p className="text-gray-700 leading-relaxed">
          शरीर, मन और आत्मा के तल पर स्वास्थ्य रक्षा एवं रोग के निदान तथा उपचार के विषय में प्रामाणिक तथा लोकहितकारी ज्ञान देने वाला, संसार का प्राचीनतम एवं अद्वितीय शास्त्र आयुर्वेद है। आयुर्वेद के अनुसार अन्न को सर्वश्रेष्ठ आहार माना गया है। और बताया गया है कि वर्ण, प्रसन्नता, सुंदर स्वरों का होना, जीवन, प्रतिभा, सुख-संतोष, शरीर की पुष्टि, बल, मेधा आदि सब की उपलब्धि अन्न के सेवन से ही दूर होती है। इसलिए हमें अन्न का ही सेवन करना चाहिए। इसके विपरीत मांस का सेवन करने से अनेक दोष और रोग उत्पन्न हो जाते हैं।
        </p>
      </div>
    </>
  );

  const englishContent = (
    <>

      {/* English version with same enhanced design */}
      <div className={`relative rounded-3xl p-8 text-white shadow-2xl mb-12 bg-cover bg-center flex flex-col justify-center items-center overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${careersimage})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/30 to-emerald-900/20"></div>
        <div className="relative z-10 text-center max-w-4xl">

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-300 to-emerald-100">
            Know Your Food
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-emerald-300 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-green-100 mb-6 font-semibold leading-relaxed drop-shadow-lg">
            "One should choose food that keeps the body healthy, the mind strong, and the soul pure and immaculate."
          </p>

        </div>
      </div>


      <div className="bg-gradient-to-r from-green-100 to-green-200 relative p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-green-800 flex items-center mb-4">
          <Leaf className="mr-2" /> Diet
        </h2>

          {/* 🔹 LOTTIE BACKGROUND */}
          <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
            <Lottie animationData={backgroundLottie}
              loop autoplay className="w-full h-full"
            />
          </div>
        <p className="text-gray-700 leading-relaxed">
          The meaning of diet is - whatever is taken from outside to inside; whatever is consumed. When we feel hungry, we eat food. That is, we consume diet. Every living being needs diet for survival. In this world, all living beings - humans, animals-birds, insects-moths or trees-plants. All have their own stomachs and all have their own hunger. All need diet. Even man-made machines need diet (energy) to run. That is, diet is necessary.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          As long as the infant resides in the mother's womb, the mother's body provides him with diet. When he comes out, he breastfeeds from the mother. Later, he is given goat, cow, buffalo milk. When he grows a little more, he is given solid food, sugar, fat, fruits, vegetables etc. In this way, as the child grows, his diet also increases and accordingly his physical development continues. In studies, sports, running around etc., as much energy as he feels the need, he feels hungry accordingly. Accordingly, he is given milk, chapati, rice, moth, fruits, vegetables etc. When the child grows older, food is arranged according to his work. If he has to do more physical labor, he needs more protein-rich food. Proper arrangement of fruits-vegetables, vitamins and mineral salts is also necessary.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          The elements of food create vital energy in the body. From that, flesh, blood, marrow, bone and ojas etc. are created. If the production of these essential elements stops in the absence of food, the body will soon fall ill. The purpose of food is not just to quench hunger somehow or satisfy the tongue.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          The purpose of food is also not that only our body becomes fat and strong from it. Rather, we consume food so that along with the nourishment of our gross body, there is also growth in our mental and spiritual health. Only when the body, mind and soul are healthy can we be completely healthy. Therefore, food that keeps the body healthy, the mind strong and the soul pure and immaculate should be selected.
        </p>
      </div>

      <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-800 flex items-center mb-4">
          <FlaskConicalOff className="mr-2" /> Diet Experts' Suggestion for Vegetarianism
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Vegetarianism is capable of keeping the mental state i.e. mood good or even improving a spoiled mood. Nowadays, the services of dietitians i.e. diet experts are being taken prominently in big, prestigious hospitals. Diet experts provide proper guidance to patients to improve health. For this, they emphasize more on adopting vegetarianism. Research is continuously going on on this subject. Researchers have accepted that the consumption of many types of food substances acts like medicine on brain disorders such as not having a good mood, staying sad, etc.
        </p>

      </div>
      <p className="text-2xl font-semibold text-blue-800 flex items-center my-8 md:ml-[7%]">
        Our food should contain all the nutrients that create balance, that provide energy and balance.
      </p>
      <div className="bg-gradient-to-r from-purple-100 to-purple-200 p-6 relative rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-purple-800 flex items-center mb-4">
          <HeartPulse className="mr-2" /> What Should Our Diet Be Like
        </h2>
         {/* 🔹 LOTTIE BACKGROUND */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <Lottie animationData={backgroundLottie2}
            loop autoplay className="w-full h-full"
          />
        </div>
        <p className="text-gray-700 leading-relaxed">
          What should our diet be like so that our health remains good, for this the World Health Organization has defined the concept of health as -
          'Not only the absence of disease or infirmity but a state of complete physical, social and mental well-being.'
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Nutrition is a science that is related to the distribution of nutritious elements in nature and food, their metabolic effects and the consequences of eating inadequate food.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Eating nutritious food in sufficient quantity keeps health good. Nutritious and sufficient food is considered to be that which provides all nutritious elements according to the needs of the body. Balanced diet provides proper nutrition from which necessary and nutritious elements are received by the body in the right and balanced form. It is very important for this to happen for physical and mental health.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Nutritious elements are those Ramayanic compounds found in food that are absorbed in food and make health better. Essential nutritious elements include vitamins, minerals, amino acids, fatty acids and some carbohydrates as sources of energy.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Nutritious elements can generally be divided into macro nutrients and micro nutrients. Macro nutrients organize the supply of diet and energy as well as form essential nutritious elements for the development of the body and its various activities.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Carbohydrates, fats, proteins, micro minerals and water are macro nutrients. Micro nutrients include vitamins (which are soluble in both water and fat) and essential micro minerals. Adequate supply of these nutritious elements is the basic fundamental need for good health, functional efficiency and productivity. In this way, our food should have all those nutrients that create balance along with energy. It should have a healthy balance of the types of food prescribed by medical science.
        </p>

      </div>

      <div className="bg-gradient-to-r from-yellow-100 to-yellow-200relative p-6 rounded-xl shadow-lg mb-8">
{/* 🔹 LOTTIE BACKGROUND */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <Lottie animationData={backgroundLottie3}
            loop autoplay className="w-full h-full"
          />
        </div>
        <p className="text-purple-800 font-bold leading-relaxed my-4 text-3xl">
          This is the specialty of vegetarianism that we can select substances according to our interest and economic condition and prepare vegetarian food.
        </p>
        <h2 className="text-2xl font-semibold text-yellow-800 flex items-center mb-4">
          <ShieldCheck className="mr-2" /> Natural Diet: Vegetarianism
        </h2>
        <p className="text-gray-700 leading-relaxed">
          In India, natural diet has been considered vegetarianism. All the great men in India have spoken in favor of vegetarian food. The side of vegetarian food is still strong today. And now the doctors of the world have proved that natural food for humans is vegetarian food. People of western countries have also started accepting the utility of vegetarian food. Diet is an important element that affects the entire life, which has a deep relation with personality building. The rule of creation is that whatever seed is sown in the earth, the same fruit is obtained.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Vegetarianism is not limited only to grains, fruits, vegetables, it has a vast form. The meaning of vegetarianism is - to make the environment of love and trust all around and make every particle of nature fearless. Vegetarianism is necessary for a balanced social progress. Since there are two main purposes of diet, first - all necessary elements should be available for the body and second - the acid-base balance of blood should remain. From this point of view, vegetarianism - which includes fruits, vegetables, dry fruits, grains etc. - is the best diet to make the body robust. All types of vitamins and nutritious elements are present in them in sufficient quantity.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          This is the specialty of vegetarianism that we can select substances according to our interest and economic condition and prepare vegetarian food. Vegetarianism is cheap as well as delicious, disease-resistant and strength-giving. Physical and mental strength and endurance are obtained from them. Therefore, nutrients can be obtained only from vegetarianism. When we can get all types of vitamins and nutritious vegetarian substances and from the rays of the sun and the purpose of our food can be fulfilled only from vegetarianism, that is, when food can be done without giving pain or suffering to anyone, then it is inappropriate to cut and kill animals. When fruits, vegetables and grains are completely nutritious for us, then what is the need to take the lives of mute animals? Why are we becoming violent and cruel and inviting many diseases through non-vegetarianism by adopting a violent attitude towards millions-crores of living beings.
        </p>

      </div>

      <div className="bg-gradient-to-r from-red-100 to-red-200 p-6 rounded-xl shadow-lg mb-8">
        <p className="text-2xl font-semibold text-green-800 flex items-center mb-4">

          People who eat vegetarian food remain disease-free, their intellect is also relatively sharp. Along with this, they also have long life.
        </p>
        <h2 className="text-2xl font-semibold text-red-800 flex items-center mb-4">
          <Sun className="mr-2" /> Why Vegetarianism
        </h2>
        <p className="text-gray-700 leading-relaxed">
          From the discoveries of modern researchers and scientists, it has become clear that people who adopt vegetarianism are more tolerant, powerful, hardworking, able to lift more weight, as well as they are calm in nature and cheerful in mind. Vegetarian people are also able to control hunger for longer and have the ability to keep long fasts. This fact has also come to light that people who eat vegetarian food remain disease-free, their intellect is also relatively sharp. Along with this, they also have long life. This reality cannot be denied that those who eat non-vegetarian against nature also have to eat some vegetarian substances. Because new non-vegetarian for humans is incomplete and age-reducing diet. Meat does not have any taste of its own. It is made tasty, that is why strong spices, fat etc. are added to it.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Whereas vegetarian substances, pulses, grains, fruits, vegetables etc. have their own distinct taste and they are eaten with taste even without any spices etc. Therefore, it can be said that there is nothing better than vegetarianism for the excellent health of humans. Adopting vegetarianism is a good option to maintain good health due to the errors related to our current lifestyle and diet.
        </p>
      </div>

      <div className="bg-gradient-to-r from-indigo-100 to-indigo-200 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-indigo-800 flex items-center mb-4">
          <Info className="mr-2" /> Grain is the Best Diet
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Ayurveda is the oldest and unique scripture in the world that gives authentic and public welfare knowledge on health protection and diagnosis and treatment of diseases at the level of body, mind and soul. According to Ayurveda, grain is considered the best diet. And it has been told that complexion, happiness, having beautiful voices, life, talent, happiness-contentment, nourishment of the body, strength, intellect etc. all are achieved only from the consumption of grain. Therefore, we should consume only grain. On the contrary, consuming meat causes many defects and diseases.
        </p>
      </div>
    </>
  );

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-xl">
      {/* Language Toggle */}
      <div className="flex justify-end mb-6 top-30 fixed right-10 z-40">
        <div className="flex bg-white rounded-full p-1 shadow-lg">
          <button
            className={`px-6 py-2 rounded-full font-medium cursor-pointer transition-all duration-300 ${language === 'en'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-600 hover:text-blue-600'}`}
            onClick={() => setLanguage('en')}
          >
            🇬🇧 English
          </button>
          <button
            className={`px-6 py-2 rounded-full font-medium transition-all cursor-pointer  duration-300 ${language === 'hi'
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
              : 'text-gray-600 hover:text-amber-600 '}`}
            onClick={() => setLanguage('hi')}
          >
            🇮🇳 हिंदी
          </button>
        </div>
      </div>

      {language === 'hi' ? hindiContent : englishContent}


    </div>
  );
};

export default Know_your_Food;