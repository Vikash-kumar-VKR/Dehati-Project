import React, { useState } from 'react';
import Lottie from "lottie-react";
import animationData from "../../assets/lottie/backgroundAbouts.json";
import careersimage from '../assets/Imaige/EnquiryImage.jpg'
const About_us = () => {
  const [language, setLanguage] = useState('hi');

  const content = {
    en: {
      title: "The Philosophy of Diet & Vitality",
      intro1: "We are committed to ensuring long life and building strong, powerful, and healthy bodies for all the citizens of India. Let us learn more.",

      intro: "We should not consume any food that dulls our digestive power or depletes our vital energy (Prana Shakti). It is clear that vegetarian food is superior.",
      sections: [
        {
          title: "Food: That Increases Vital Power",
          body: [
            "Five types of air (Vayu) circulating in the body have been described. In Ayurveda, these are called the five Pranas:",
            "1. **Prana:** The power of the body that pulls air inside through breath. The vital element is retained from this, which transmits energy to the body by purifying the blood containing internal filth and pollution.",
            "2. **Apana:** The power of the body that makes the expulsion of contaminated elements from inside the body possible. It is also called exhalation. It pushes contaminated air out through the mouth, nose, anus, and pores.",
            "3. **Vyana:** The vital power residing in the navel is called Vyana. It controls the digestive fire (Jatharagni) and gathers essential nutrients for the body. Therefore, in the language of Yoga, the navel is called the center of radiance (Tejas Kendra).",
            "4. **Udana:** The vital element or physical power that, mixing with blood, reaches all muscles, nerves, veins, and bones, making them capable and active.",
            "5. **Samana:** This is the vital element that conducts all the working systems of the body. It corrects their errors or disabilities.",
            "Both under-nutrition and malnutrition cause difficulty in the body's functions and movement cycle. They put pressure of unpleasant workload on the important, valuable, but extremely delicate organs of the body. They damage these organs with their fatal elements. That is why diet is also cited as a cause of premature death.",
            "There are five types of Prana, but only two types of Prana-Shakti (Vital Power) are described. First - the vital power generated from nutrition or diet. Second - the vital power that is the root basis of our life and mobility.",
            "Therefore, we should not consume any food that dulls our digestive power or depletes our vital energy. Hence, it is clear that vegetarian food is best because it is also natural. It provides satisfaction and also provides nutrition to the body."
          ]
        },
        {
          title: "A Perspective: Swami Dayanand Saraswati's Dialogue",
          body: [
            "Let's look at a dialogue of Swami Dayanand Saraswati, the founder of Arya Samaj. Once Swami Ji was sitting on the cold sand on the banks of the Ganges at night. Just then, an English Collector came there with his priest friend.",
            "The Collector asked the Maharishi, 'We are surprised that you are sitting on the cold sands of the Ganges bank at night in this winter season wearing only a loincloth. Do you not feel cold?'",
            "Swami Ji was about to answer when the priest friend spoke up - 'He has become stout by eating nutritious things like eggs and meat, how can he feel cold?'",
            "Swami Ji laughed and said - 'What rich food can we Dal-Roti eaters eat? If we pushed hard, we drank some milk. You are the ones who eat rich food. If feeling cold or not depends on eating meat and eggs, then come, take off your clothes and sit with me for a while.'",
            "Hearing this, he became ashamed and changed the subject, saying - 'Okay, then what is the reason for you not feeling cold?'",
            "Swami Ji explained - 'The main reason for this is practice (Abhyas). Your face always remains open, so you do not feel the need to cover it even at this time.'",
            "We should eat such that our mental and physical health and our conduct remain balanced. Its effect will be not only on the body but on the whole life."
          ]
        },
        {
          title: "Balanced Diet",
          body: [
            "Balanced food means the supply of elements according to the needs of the body. No element should be even slightly more or slightly less than necessary. If these elements are available to our body in small quantities, many functions of our body will not be able to be completed. If these elements enter our body in excess quantities, they will create various types of disturbances.",
            "If our body continues to receive the supply of these elements at the right time, then the body will remain healthy and will remain capable of performing all kinds of tasks and actions.",
            "A research has also been conducted recently at Cambridge University regarding balanced diet. According to the research, a balanced diet not only keeps our health right but is also helpful in increasing lifespan. According to the research report, if attention is paid to balanced diet regularly, a person's life can increase by up to fourteen years.",
            "This research was conducted on twenty thousand people aged 45 to 69 years for about ten years. The study also revealed the fact that eating fruits and vegetables in appropriate quantities, and not smoking or consuming intoxicants keeps our body healthy and the possibility of diseases remains low.",
            "The research also revealed that those who do physical exercise, yoga, and meditation live longer."
          ]
        },
        {
          title: "Nature's Gift: Vegetarianism",
          body: [
            "Nature has given a unique gift to humans in the form of vegetarianism. The various beneficial elements present in vegetables and fruits not only provide excellent health to the body but also protect against many diseases.",
            "Green leafy vegetables are excellent sources of beneficial elements like 'Carotene' and Vitamin-C. 'Lutein' and Zeaxanthin substances present in them protect against blindness and increase eyesight. apart from this, Iron, Calcium, Riboflavin, and Folic Acid are also found in abundance in them.",
            "The element named 'Cellulose' present in vegetables helps in keeping the stomach clean, and due to this, there is no complaint of constipation. Just keep in mind that vegetables should be cooked in a vessel to avoid destroying nutrients. To save them, they should not be fried too much while cooking. Also, they can be covered.",
            "Our food can also be made balanced with vegetables and sprouted grains. The total point is that 'Unbalanced Diet' is defined as the lack of necessary diet for good health in our food. There should be balance and inclusion of all elements.",
            "Our stomach has some glands and other chemical elements that mix with the food to complete a special chemical process."
          ]
        },
        {
          title: "Physical Process of Digestion",
          body: [
            "Four ways of eating food have been described here - Bhojya, Charvya, Choshya, and Lehya. Bhojya means edible, Charvya means chewable, Choshya means suckable, and Lehya means lickable. Food is consumed in these four ways only.",
            "Whatever we eat as food, first of all, we organize it in the form of a morsel according to the capacity of our mouth. There can be many tastes and many substances in this morsel of ours. Some substance may be hard, dry, and some may be wet and soft. Our stomach will not accept it as it is. If we swallow it forcibly, it will not digest. Our body will try to expel what does not digest.",
            "Our intestines and anus are made of extremely delicate muscles. Therefore, the passing of such substances through them can be very painful and a cause of permanent damage.",
            "Nature has made teeth in our mouth capable of cutting, chewing, and grinding that substance very finely for the safety of the body, but by not using them properly, we invite diseases.",
            "Our tongue is always ready to perform the task of delivering hard substances to the teeth. Meanwhile, salivary glands keep releasing liquid chemicals according to the need to wet that substance and make it soft enough to grind and swallow.",
            "It is worth noting here that this process of the mouth dissects the useful elements of our diet and makes them suitable to be accepted by the body. Otherwise, the chemical capacity of the stomach and intestines will remain unable to do anything.",
            "Some glands in our stomach and other chemical elements mix in this diet and complete a special chemical process. Then, the intestines absorb the elements presented for the body from this diet and send them to the rectal area for mixing in the blood. The remaining garbage is thrown out through feces and urine.",
            "Nutrients or contaminated elements mixed in the blood spread throughout the body. This blood reaches our brain. Thoughts arise in our mind according to the nature of these elements. Movements happen in the organs of our body according to the orders of the mind and intellect, which is called our conduct.",
            "**Scientific Fact:** Food is very important for the nutrition of the body. According to science, generally, Protein, Carbohydrates, Fat, Salts, Alkalis, Iron, and Life Elements (Vitamins) etc. are required for the nutrition of our body. These elements are capable of conducting the internal and external activities of our body and protecting physical health. Therefore, they should be included in our diet."
          ]
        },
        {
          title: "Better Effect on the Body",
          body: [
            "Vegetarian substances have a better effect on the human body. This is a subject of much discussion these days.",
            "Four elements are considered essential for our health and proper maintenance of the body - Fat, Protein, Minerals, and Carbohydrates. All these elements are easily available to us in vegetarian food.",
            "New discoveries are coming to the fore daily in this field. Non-vegetarian food is a good source of obtaining protein. Eating meat provides more protein than needed, but it is also more harmful to the body.",
            "According to the famous dietician Dr. Chittahad, consuming excess protein produces uric acid in the body which is harmful to health. Excess of protein is at the root of many diseases of the human race.",
            "Studies show that our bones become weaker with age. At the age of sixty-five, the bones of a vegetarian person weaken by 3 percent, but those of a non-vegetarian by 7 percent. Women's bones are weaker than men's. Vegetarian women's by 18 percent and non-vegetarian's by 35 percent. The physical frame of most sixty-five-year-old elderly women who are non-vegetarians remains only two-thirds. Even at this growing age, most vegetarian women have been found to be healthier and more active.",
            "The conclusion of researches is that there is less fiber but more fat and cholesterol in non-vegetarian food. Vegetarian food does not contain fat and cholesterol (of the bad kind) and has adequate fibers which are necessary for digesting food. Heart diseases are mainly caused by high cholesterol and fat. Greens, vegetables, fruits, grains i.e., vegetarian food is best for the heart.",
            "Vegetarianism raises our immunity level against infection, so if vegetarians get a wound due to injury etc., it heals quickly. The above qualities are not in non-vegetarian food.",
            "Uric acid accumulated in the body due to meat consumption does not leave quickly and provides favorable opportunities for diseases. There is no such element that we need and is not available from vegetarian food. The need is only to adopt caution and diversity.",
            "Diversity in food is necessary because every nutrient is not in everything. All grains like rice, wheat, sorghum, millet, barley, maize etc. should be taken in turns. Similarly, pulses, vegetables, and fruits should also be eaten. Apart from this, even if a little, one can increase the quantity of nutrients in their vegetarian diet by taking dry fruits."
          ]
        }
      ]
    },
    hi: {

      title: "आहार और प्राण-शक्ति",

                  intro1: "हम भारतवर्ष के समस्त नागरिकों के दीर्घायु तथा बलशाली, शक्तिशाली और निरोगी शरीर बनाए रखने के लिए कृतसंकल्प हैं। आइए, हम जानते हैं।",

      intro: "हम कोई ऐसा आहार ग्रहण न करें जो हमारी पाचन-शक्ति को मंद बनाए या फिर प्राण-शक्ति को क्षीण करे। स्पष्ट ही है कि शाकाहारी भोजन ही श्रेष्ठ है।",
      sections: [
        {
          title: "भोजनः जो प्राण-शक्ति बढ़ाए",
          body: [
            "शरीर में संचरण करने वाली वायु के पांच भेद बताए गए हैं। आयुर्वेद में इन्हीं को पांच प्राण बताए गए हैं।",
            "1. **प्राण:** शरीर की वह शक्ति जो वायु को श्वास के जरिए भीतर खींचती है। इसमें से उसे प्राण-तत्त्व को भीतर रोक लिया जाता है, जो शरीर की आंतरिक गंदगी और प्रदूषण से युक्त रक्त को शुद्ध कर शरीर में ऊर्जा का संप्रेषण करती है।",
            "2. **अपान:** शरीर की वह शक्ति जो शरीर के भीतर दूषित हुए तत्त्वों को शरीर से बाहर निष्कासन संभव करती है। इसे उच्छ्वास या प्रश्वास भी कहते हैं। यह मुंह, नाक, गुदा और रोमकूपों से दूषित वायु को बाहर धकेलती है।",
            "3. **व्यान:** नाभि में निवास करने वाली प्राण-शक्ति को व्यान कहते हैं। यह जठराग्नि को नियंत्रित कर शरीर के लिए अनिवार्य पोषक तत्त्व जुटाती है। अतः योग की भाषा में नाभि को ही तेजस केंद्र कहा गया है।",
            "4. **उदान:** वह प्राण तत्त्व या शारीरिक शक्ति, जो रक्त के साथ मिलकर समस्त मांसपेशियों, नस-नाड़ियों, शिराओं व अस्थियों तक पहुंचकर उन्हें सक्षम व सक्रिय बनाती है।",
            "5. **समान:** यह वह प्राण तत्त्व है जो शरीर की समस्त कार्यप्रणालियों का संचालन करता है। उनकी त्रुटियों या अशक्तताओं में संशोधन करता है।",
            "अपोषण और कुपोषण दोनों ही शरीर के कार्यों तथा गतिचक्र में कठिनाई पैदा करते हैं। शरीर के महत्त्वपूर्ण और मूल्यवान परंतु अति नाजुक अंगों पर अप्रिय कार्यभार का दबाव डालते हैं। अपने घातक तत्त्वों से इन अंगों को क्षति पहुंचाते हैं। इसीलिए अकाल मृत्यु का एक कारण आहार को भी बताया गया है।",
            "प्राण के पांच प्रकार हैं तो प्राण-शक्ति के केवल दो ही प्रकार बताए गए हैं। पहला- वह प्राणशक्ति जो पोषण या आहार से उत्पन्न होती है। दूसरा वह प्राणशक्ति जो हमारे जीवन और सचलता का मूल आधार है।",
            "अतः हमें कोई ऐसा आहार ग्रहण नहीं करना चाहिए जो हमारी पाचन शक्ति को मंद बनाए या फिर प्राण-शक्ति को क्षीण करे। इसलिए स्पष्ट ही है कि शाकाहारी भोजन ही श्रेष्ठ है क्योंकि यही स्वाभाविक भी है। इसी से तृप्ति भी मिलती है शरीर को पोषण भी मिलता है।"
          ]
        },
        {
          title: "एक दृष्टिकोण: स्वामी दयानंद सरस्वती का संवाद",
          body: [
            "एक दृष्टि आर्य समाज के संस्थापक स्वामी दयानंद सरस्वती के संवाद पर। एक बार स्वामी जी रात्रि के समय गंगा के तट पर ठंडी बालू पर बैठे थे। तभी एक अंग्रेज कलेक्टर अपने पादरी मित्र के साथ वहां आए।",
            "कलेक्टर महोदय महर्षि से कहने लगे हमें इस बात का आश्चर्य है कि आप गंगा के तट पर ठंडी बालूका पर रात्रि के समय केवल एक लंगोट लगाए हुए इस शीतकाल में बैठे हैं, क्या आपको सर्दी नहीं लगती?",
            "स्वामीजी उत्तर देने वाले ही थे कि तभी पादरी मित्र बोले-ये अंडे और मांस आदि पौष्टिक पदार्थ खा-खाकर मुटिया गए हैं, इन्हें सर्दी कैसे लग सकती है?",
            "स्वामीजी ने हंसकर कहा- हम दाल रोटी के खाने वाले क्या माल खा सकते हैं? बहुत जोर मारा तो कुछ दूध पी लिया। माल तो आप खाते हैं। यदि शीत का लगना, न लगना मांस अंडे खाने पर ही निर्भर है तो आइए, वस्त्र उतारकर थोड़ी देर मेरे साथ बैठ जाइए।",
            "यह सुनकर पर वह लज्जित हो गए और विषय बदल कर कहने लगे- अच्छा तो फिर आपको शीत ना लगने का क्या कारण है?",
            "स्वामीजी ने बताया- इसका मुख्य कारण अभ्यास है। आपका मुख सदा खुला रहता है इसलिए उसे ढकने की इस समय भी आपको आवश्यकता प्रतीत नहीं होती।",
            "हमारा मानसिक और शारीरिक स्वास्थ्य, हमारा आचरण जिससे संतुलित रहे वैसा ही हम खाएं। इसका असर तन पर ही नहीं बल्कि समूचे जीवन पर होगा।"
          ]
        },
        {
          title: "संतुलित भोजन",
          body: [
            "संतुलित भोजन यानी शरीर की जरूरत के हिसाब से तत्त्वों की पूर्ति। कोई भी तत्त्व तनिक भी अधिक न हो और न आवश्यकता से तनिक भी कम हो। यदि ये तत्त्व हमारे शरीर को कम मात्रा में मिलेंगे तो हमारे शरीर की अनेक क्रियाएं संपन्न ही न हो सकेंगी। यदि ये तत्त्व अधिक मात्रा में हमारे शरीर में प्रविष्ट हो जाएंगे तो भांति-भांति के उपद्रव खड़े करेंगे।",
            "यदि हमारे शरीर को सही समय पर इन तत्त्वों की आपूर्ति होती रहती है तो शरीर स्वस्थ रहेगा और हर प्रकार के कार्य और क्रियाएं करने में सक्षम भी बना रहेगा।",
            "संतुलित भोजन के संबंध में हाल ही में कैम्ब्रिज विश्वविद्यालय में एक शोध भी हुआ है। शोध के अनुसार संतुलित खान-पान से न केवल हमारा स्वास्थ्य ठीक रहता है, अपितु यह आयु बढ़ाने में भी सहायक है। शोध की रिपोर्ट के मुताबिक यदि नियमित रूप से संतुलित खान-पान का ध्यान रखा जाए तो किसी व्यक्ति की आयु चौदह वर्ष तक बढ़ सकती है।",
            "यह शोध 45 से 69 वर्ष की आयु के बीस हजार लोगों पर लगभग दस वर्ष तक किए गए। अध्ययन में यह तथ्य भी सामने आया कि उचित मात्रा में फल-सब्जी आदि खाने, धूम्रपान व नशा न करने से हमारा शरीर स्वस्थ रहता है और बीमारियां होने की संभावना भी कम रहती है।",
            "शोध में यह बात भी सामने आई कि जो लोग शारीरिक व्यायाम, योग व ध्यान करते हैं, वे दीर्घायु होते हैं।"
          ]
        },
        {
          title: "प्रकृति की सौगात: शाकाहार",
          body: [
            "प्रकृति ने मनुष्य को एक अनुपम सौगात शाकाहार के रूप में दी है। शाक-सब्ज़ियों एवं फलों में विद्यमान विभिन्न लाभदायक तत्त्व जहां शरीर को उत्तम स्वास्थ्य प्रदान करते हैं, वहीं अनेक रोगों से बचाव भी करते हैं।",
            "हरे पत्तों वाले शाक 'कैरोटिन' एवं विटामिन-सी जैसे लाभदायी तत्त्वों के बेहतरीन स्त्रोत हैं। इनमें मौजूद 'ल्यूटीन' एवं इआजैन्थीन पदार्थ अंधता से रक्षा कर नेत्र ज्योति बढ़ाते हैं। इसके अतिरिक्त इनमें आयरन, कैल्शियम, राइबोफ्लैविन एवं फोलिक एसिड भी बहुतायत से पाए जाते हैं।",
            "शाक-सब्जियों में मौजूद 'सेल्युलोज' नामक तत्त्व पेट को साफ़ रखने में मदद करता है, और इनके कारण कब्ज की शिकायत भी नहीं रहती। बस, ध्यान रखने की बात इतनी-सी है कि शाक-सब्ज़ियों के पोषक तत्त्वों को नष्ट करने से बचाने के लिए इन्हें पकाते समय अधिक तलना नहीं चाहिए। साथ ही इन्हें ढके बर्तन में पकाना चाहिए।",
            "सब्जी और अंकुरित अनाज आदि से भी अपने भोजन को संतुलित बनाया जा सकता है। बात कुल इतनी ही है कि हमारे भोजन में उत्तम स्वास्थ्य के लिए आवश्यक आहार ही 'असंतुलित आहार' कहलाता है। सभी तत्त्वों का संतुलन और समावेश हो।",
            "आमाशय में हमारी कुछ ग्रंथियां तथा और भी दूसरे रासायनिक तत्त्व आहार में मिलकर एक विशेष रासायनिक प्रक्रिया संपन्न कराते हैं।"
          ]
        },
        {
          title: "आहार की शारीरिक प्रक्रिया",
          body: [
            "हमारे यहां भोजन करने के तरीके भी चार प्रकार के बताए गए हैं-भोज्य, चर्व्य, चोष्य और लेह। भोज्य यानी खाने योग्य, चर्व्य यानी चबाने योग्य, चोष्य यानी चूसने योग्य और लेह यानी चाटने योग्य। इन चारों तरीकों से ही आहार ग्रहण किया जाता है।",
            "हम आहार के रूप में जो कुछ खाते हैं, सबसे पहले उसे अपने मुंह की क्षमता के अनुसार कौर या निवाले के रूप में संघटित करते हैं। हमारे इस कौर या निवाले में अनेक स्वाद और अनेक पदार्थ हो सकते हैं। कोई पदार्थ कड़ा, सूखा हो तो कोई गीला और मुलायम भी हो सकता है। हमारा पेट चाहे जैसा तो स्वीकार करेगा नहीं। यदि हम उसे जबरन निगल जाएं तो यह पचेगा नहीं। जो पचेगा उसे हमारा शरीर वैसा ही बाहर निकाल देने की कोशिश करेगा।",
            "हमारी आंतें और गुदा अत्यंत नाजुक मांसपेशियों से बनी हैं। इसलिए ऐसे पदार्थों का उनमें से गुज़रना बहुत कष्टकारी और स्थाई क्षति का कारण भी हो सकता है।",
            "प्रकृति ने तो शरीर की सुरक्षा के लिए हमारे मुंह में काटने, चबाने और उस पदार्थ को बिलकुल बारीक पीसने की क्षमता वाले दांत बनाए हैं लेकिन हम इनका समुचित उपयोग न कर रोगों को बुलावा ही देते हैं।",
            "दांतों तक कठोर पदार्थों को पहुंचाने का कार्य करने के लिए हमारी जिह्वा सदैव तत्पर रहती है। इस बीच लार ग्रंथियां आवश्यकता के हिसाब से द्रव रसायन छोड़कर उस पदार्थ को गीला और पीसने तथा निगलने लायक मुलायम करती रहती हैं।",
            "यहां यह बात ध्यान रखने योग्य है कि मुंह की यह प्रक्रिया ही हमारे आहार के उपयोगी तत्त्वों को विच्छेदित कर शरीर द्वारा ग्रहण किए जाने योग्य बनाती है। अन्यथा आमाशय और आंतों की रासायनिक क्षमता कुछ भी कर पाने में असमर्थ ही रहेगी।",
            "आमाशय में हमारी कुछ ग्रंथियां तथा और भी दूसरे रासायनिक तत्त्व इस आहार में मिलकर एक विशेष रासायनिक प्रक्रिया संपन्न कराते हैं। तब आंतों द्वारा इस आहार में से शरीर के लिए प्रस्तुत तत्त्वों का अवशोषण कर रक्त में मिश्रण के लिए गुदों में भेज दिया जाता है। शेष कूड़ा-कर्कट मल-मूत्र द्वारा बाहर फेंक दिया जाता है।",
            "रक्त में मिले हुए पोषक या दूषित तत्त्व पूरे शरीर में फैल जाते हैं। यही रक्त हमारे मस्तिष्क में पहुंचता है। इन तत्त्वों की प्रवृत्ति के अनुसार ही हमारे मन में विचार उठते हैं। मन और बुद्धि के आदेशानुसार ही हमारे शरीर के अंगों में हरकतें होती हैं, जिन्हें हमारा आचरण कहा जाता है।",
            "**वैज्ञानिक तथ्यः** शरीर के पोषण के लिए आहार बहुत जरूरी है। विज्ञान के अनुसार हमारे शरीर को पोषण के लिए सामान्यतः प्रोटीन, कार्बोहाइड्रेट्स, वसा, लवण, क्षार, लौह और जीवन तत्त्व (विटामिन्स) आदि की आवश्यकता होती है। ये तत्त्व ही हमारे शरीर के भीतर और बाहर की क्रियाओं के संचालन और शारीरिक स्वास्थ्य की सुरक्षा करने में समर्थ है। अतः हमारे आहार में इनका समावेश होना चाहिए।"
          ]
        },
        {
          title: "शरीर पर बेहतर प्रभाव",
          body: [
            "मानव शरीर पर शाकाहारी पदार्थों का बेहतर प्रभाव पड़ता है। यह इन दिनों अधिक चर्चा का विषय है।",
            "हमारे स्वास्थ्य और शरीर के समुचित रखरखाव के लिए चार तत्त्व आवश्यक माने गए हैं- वसा, प्रोटीन, खनिज एवं कार्बोहाइड्रेट। ये सभी तत्त्व हमें शाकाहार में सहज उपलब्ध हैं।",
            "इस क्षेत्र में नित नई खोजें सामने आ रही हैं। मांसाहार प्रोटीन प्राप्त करने का अच्छा स्त्रोत है। मांस खाने से जरूरत से अधिक प्रोटीन मिलता है, लेकिन यह शरीर के लिए हानिकारक भी ज्यादा है।",
            "सुप्रसिद्ध आहार शास्त्री डॉ. चिट्टहड के अनुसार अधिक प्रोटीन के सेवन से शरीर में यूरिक एसिड बनता है जो सेहत के लिए नुकसानदायी है। मानव जाति के अनेक रोगों के मूल में प्रोटीन की अधिकता है।",
            "अध्ययन बताते हैं कि उम्र बढ़ने के साथ-साथ हमारी हड्डियां कमजोर होती जाती हैं। पैंसठ वर्ष की आयु में शाकाहारी व्यक्ति की हड्डियां 3 प्रतिशत कमजोर पड़ती हैं लेकिन मांसाहारी की 7 प्रतिशत। महिलाओं की हड्डियां पुरुष से ज्यादा कमजोर होती हैं। शाकाहारी महिलाओं की 18 प्रतिशत और मांसाहारी की 35 प्रतिशत। अधिकतर पैंसठ वर्षीय वृद्ध महिलाओं का शारीरिक ढांचा दो तिहाई ही रह जाता है जो मांसाहारी होती हैं। इस बढ़ती उम्र में भी अधिकांश शाकाहारी महिलाएं अधिक स्वस्थ व चुस्त पाई गई हैं।",
            "शोधों का निष्कर्ष है कि मांसाहार में रेशे कम लेकिन वसा और कॉलेस्ट्रोल अधिक होता है। शाकाहार में वसा और कोलेस्ट्रोल नहीं होता और रेशे पर्याप्त होते हैं जो भोजन पचने के लिए जरूरी हैं। दिल की बीमारियां मुख्यतः अधिक कोलस्ट्रोल और वसा के कारण होती हैं। हृदय के लिए साग-सब्जियां, फल, अनाज अर्थात् शाकाहार ही उत्तम है।",
            "शाकाहार, संक्रमण के प्रति हमारे प्रतिरक्षा स्तर को ऊंचा करता है, इसलिए यदि शाकाहारियों को कहीं चोट आदि से घाव हो जाए तो वह जल्दी ठीक होता है। उपरोक्त गुण मांसाहार में नहीं है।",
            "मांस सेवन से शरीर में जमा यूरिक एसिड शीघ्र नहीं निकलता और बीमारियों के अनुकूल अवसर उपलब्ध कराता है। ऐसा कोई तत्त्व नहीं जिसकी हमें जरूरत हो और वह हमें शाकाहार से उपलब्ध न हो सके। जरूरत केवल सावधानी और विविधता को अपनाने की है।",
            "भोजन में विविधता इसलिए आवश्यक है कि हर पोषक तत्त्व हर चीज में नहीं होता। सभी अनाज जैसे चावल, गेहूं, ज्वार, बाजरा, जौ, मक्का आदि बारी-बारी से लिए जाने चाहिए। इसी प्रकार दालें, सब्जियां तथा फल भी खाने चाहिए। इसके अलावा थोड़ा थोड़ा ही सही, सूखे मेवे लेकर भी अपने शाकाहार में पोषक तत्त्वों की मात्रा बढ़ा सकते हैं।"
          ]
        }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 text-gray-900 relative">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-amber-200/20 to-orange-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-l from-green-200/20 to-emerald-200/20 rounded-full blur-3xl"></div>
      </div>









      <div className="flex justify-end top-25 fixed right-10 z-40 mb-6">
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









      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-24 relative">
        {/* Decorative header elements */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>

        {/* Header */}
        <header className="text-center mb-20 mt-8">





          <div>
            <div className="inline-block mb-4 px-4 py-1 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-full border border-amber-200">
              <span className="text-sm font-semibold text-amber-700">
                {language === 'en' ? 'Ancient Wisdom & Modern Science' : 'प्राचीन ज्ञान और आधुनिक विज्ञान'}
              </span>

            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight ">
              <span className="bg-gradient-to-r from-amber-700 via-amber-800 to-orange-800 bg-clip-text text-transparent">
                {currentContent.title}

              </span>
            </h1>
          </div>


           <div className="max-w-3xl mx-auto">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-amber-100">
              <p className="text-xl md:text-2xl text-gray-700 font-serif italic leading-relaxed">
                "{currentContent.intro1}"
              </p>
              
            </div>
          </div>
          <div className="flex items-center justify-center my-8">
            <div className="w-16 h-1 bg-gradient-to-r from-amber-300 to-amber-500 rounded-full"></div>
            <div className="mx-4">
              <div className="w-4 h-4 bg-amber-500 rounded-full animate-pulse"></div>
            </div>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-amber-100">
              <p className="text-xl md:text-2xl text-gray-700 font-serif italic leading-relaxed">
                "{currentContent.intro}"
              </p>
              <div className="mt-4 flex items-center justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-700">
                    {language === 'en' ? 'Ayurvedic Principles' : 'आयुर्वेदिक सिद्धांत'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Sections */}
        <div className="space-y-16">
          {currentContent.sections.map((section, index) => (
            <div
              key={index}
              className="relative group"
              data-aos="fade-up"
            >
              {/* Section number */}
              <div className="absolute -left-6 md:-left-10 top-0 ">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
              </div>

              {/* Main section card */}
              <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl shadow-amber-900/10 border border-amber-100 transition-all duration-500 hover:shadow-3xl hover:shadow-amber-900/20 hover:border-amber-200 overflow-hidden">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-50 to-transparent rounded-bl-full"></div>

                <h2 className="text-2xl md:text-4xl font-bold mb-8 pb-6 border-b border-amber-100 relative">
                  <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    {section.title}
                  </span>
                  <div className="absolute bottom-0 left-0 w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-300 rounded-full"></div>
                </h2>














                <div className="relative overflow-hidden">

                  {/* 🔹 LOTTIE BACKGROUND */}
                  <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                    <Lottie
                      animationData={animationData}
                      loop
                      autoplay
                      className="w-full h-full"
                    />
                  </div>

                  {/* 🔹 CONTENT */}
                  <div className="space-y-6 text-gray-700 leading-relaxed text-lg relative z-10">
                    {section.body.map((paragraph, pIndex) => {
                      const isNumbered = /^\d+\./.test(paragraph);

                      return (
                        <div key={pIndex} className={`${pIndex > 0 ? "pt-4" : ""} transition-all duration-300 hover:translate-x-1`}
                        >
                          {isNumbered ? (
                            <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                <div className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-50 rounded-full flex items-center justify-center border border-amber-200">
                                  <span className="text-amber-700 font-bold">
                                    {paragraph.match(/^\d+/)[0]}
                                  </span>
                                </div>
                              </div>
                              <p className="text-justify">
                                {paragraph.split("**").map((part, i) =>
                                  i % 2 === 1 ? (
                                    <strong
                                      key={i}
                                      className="text-amber-800 bg-gradient-to-r from-amber-100 to-orange-50 px-1 rounded"
                                    >
                                      {part}
                                    </strong>
                                  ) : (
                                    part
                                  )
                                )}
                              </p>
                            </div>
                          ) : (
                            <p className="text-justify">
                              {paragraph.split("**").map((part, i) =>
                                i % 2 === 1 ? (
                                  <strong
                                    key={i}
                                    className="text-amber-800 bg-gradient-to-r from-amber-100 to-orange-50 px-1 rounded"
                                  >
                                    {part}
                                  </strong>
                                ) : (
                                  part
                                )
                              )}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>


                {/* Section footer decoration */}
                <div className="mt-8 pt-6 border-t border-amber-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-500">
                        {language === 'en' ? 'Ancient Wisdom' : 'प्राचीन ज्ञान'}
                      </span>
                    </div>
                    <div className="text-amber-400">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connecting line between sections */}
              {index < currentContent.sections.length - 1 && (
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                  <div className="w-1 h-8 bg-gradient-to-b from-amber-300 to-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Conclusion */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-8 md:p-12 border border-amber-200 shadow-xl">
            <div className="inline-block p-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mb-6">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 21.035l-9-8.638 2.791-2.87 6.156 5.874 12.21-12.436 2.843 2.817z" />
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-amber-800 mb-4">
              {language === 'en' ? 'Conclusion' : 'निष्कर्ष'}
            </h3>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
              {language === 'en'
                ? 'The path to health and vitality lies in conscious, balanced, and natural vegetarian eating. Our ancient wisdom combined with modern scientific understanding points us towards a lifestyle that honors both body and soul.'
                : 'स्वास्थ्य और जीवन शक्ति का मार्ग सचेत, संतुलित और प्राकृतिक शाकाहारी भोजन में निहित है। हमारा प्राचीन ज्ञान आधुनिक वैज्ञानिक समझ के साथ मिलकर हमें एक ऐसी जीवन शैली की ओर इंगित करता है जो शरीर और आत्मा दोनों का सम्मान करती है।'
              }
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">🌿 Vegetarianism</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">⚖️ Balance</span>
              <span className="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">💪 Vitality</span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">🧠 Wisdom</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-amber-200">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <div className="text-gray-600">
                <p className="font-medium">
                  {language === 'en' ? 'Promoting Health & Harmony' : 'स्वास्थ्य और सद्भाव को बढ़ावा'}
                </p>
                <p className="text-sm mt-1 text-gray-500">
                  {language === 'en'
                    ? 'Based on Ancient Ayurvedic Principles & Modern Research'
                    : 'प्राचीन आयुर्वेदिक सिद्धांत और आधुनिक शोध पर आधारित'
                  }
                </p>
              </div>
            </div>
            <div className="text-gray-400 text-sm mt-6">
              {language === 'en'
                ? '© 2024 Ancient Wisdom Modern Living. All wisdom preserved.'
                : '© 2024 प्राचीन ज्ञान आधुनिक जीवन। सभी ज्ञान संरक्षित।'
              }
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};



export default About_us