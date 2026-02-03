import React, { useState } from "react";
import careersImage from "../assets/Imaige/careers.jpg";
import CEOSirImage from "../assets/Imaige/CEOSirImage.jpg"
import { MapPin, Briefcase, Users, Heart, Globe, Upload, CheckCircle, Send, Link } from "lucide-react";
import vikash from '../assets/Imaige/vikash.png'

import api from "../../api/Oxios";
const Careers = () => {
  const [language, setLanguage] = useState("hi");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    qualifications: "",
    experience: "",
    applyForPost: "",
    resume: null,
  });

  // ================= TRANSLATIONS =================
  const content = {
    en: {
      heroTitle: "Build Your Career With Us",
      heroDesc: "Work with passionate people. Create meaningful impact. Grow every day.",
      ctaButton: "View Open Positions",
      // New Vision Section Text
      visionTitle: "Career at Dehati",
      visionDesc1: "Identifying, recruiting, and enabling the right people in the right teams is by far one of the highest leverage roles any of us play within the organization.",
      visionDesc2: "We are always on the lookout for exceptional folks to join Dehati, no matter their experience. If you're passionate about what we’re building, we’ll find a place for you. We create opportunities around great people, not the other way around.",
      criteriaTitle: "When we meet potential team members, we ask ourselves:",
      criteria: [
        "Are they smarter than us?",
        "Are they more ambitious than us?",
        "Do they take full ownership of their lives?",
        "Are they comfortable saying, 'I don’t know'?",
      ],
      inviteText: "If that sounds like you, we’d love to meet...",
      formHeader: "Fill and Submit Details",
      // Team Section
      teamTitle: "Meet Our Team",
      teamDesc: "A team driven by innovation and collaboration.",
    },
    hi: {
      heroTitle: "हमारे साथ अपना करियर बनाएं",
      heroDesc: "जुनूनी लोगों के साथ काम करें। सार्थक प्रभाव डालें। हर दिन आगे बढ़ें।",
      ctaButton: "नौकरियां देखें",
      // New Vision Section Text
      visionTitle: "देहाती (Dehati) में करियर",
      visionDesc1: "सही टीमों में सही लोगों की पहचान करना, भर्ती करना और उन्हें सक्षम बनाना हमारे द्वारा संगठन के भीतर निभाई जाने वाली सबसे महत्वपूर्ण भूमिकाओं में से एक है।",
      visionDesc2: "हम हमेशा देहाती में शामिल होने के लिए असाधारण लोगों की तलाश में रहते हैं, चाहे उनका अनुभव कुछ भी हो। यदि आप उस चीज़ के प्रति जुनूनी हैं जो हम बना रहे हैं, तो हम आपके लिए जगह ढूंढ लेंगे। हम महान लोगों के इर्द-गिर्द अवसर पैदा करते हैं, न कि इसके विपरीत।",
      criteriaTitle: "जब हम संभावित टीम के सदस्यों से मिलते हैं, तो हम खुद से पूछते हैं:",
      criteria: [
        "क्या वे हमसे ज़्यादा स्मार्ट हैं?",
        "क्या वे हमसे ज़्यादा महत्वाकांक्षी हैं?",
        "क्या वे अपने जीवन की पूरी जिम्मेदारी लेते हैं?",
        "क्या वे 'मुझे नहीं पता' कहने में सहज हैं?",
      ],
      inviteText: "यदि यह आपकी तरह लगता है, तो हम मिलना चाहेंगे...",
      formHeader: "विवरण भरें और जमा करें",
      // Team Section
      teamTitle: "हमारी टीम से मिलें",
      teamDesc: "नवाचार और सहयोग से प्रेरित एक टीम।",
    },
  };

  const t = content[language];
  const teamMembers = [
    { id: 2, name: "Saket Kumar Keshri", role: { en: "Full Stack Developer", hi: "फुल स्टैक डेवलपर" }, image: "https://ai-assistance-journaling-app.s3.amazonaws.com/44b2e147-06ea-4030-b530-f21d76f26bcd_image.jpg" , Portfolio:"https://keshrisaket.github.io/portfolio/"},
    { id: 1, name: "Dr M. N. Azam", role: { en: "CEO & Founder", hi: "सीईओ और संस्थापक" }, image: CEOSirImage, Portfolio:"" },
    { id: 3, name: "Vikash Kumar", role: { en: "Full Stack Developer", hi: "फुल स्टैक डेवलपर" }, image: vikash, Portfolio:"https://vikashkumargportfolio.netlify.app/" }
  ];
 
  // ================= FORM SUBMISSION =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const apiData = new FormData();
    apiData.append('name', formData.name);
    apiData.append('email', formData.email);
    apiData.append('mobile', formData.mobile);
    apiData.append('qualifications', formData.qualifications);
    apiData.append('experience', formData.experience);
    apiData.append('applyForPost', formData.applyForPost);
    apiData.append('resumeFileName', formData.resume ? formData.resume.name : "");
    if (formData.resume) apiData.append('resume', formData.resume);

    try {
      const response = await api.post("/api/public/catalog/submit-career-application",
        apiData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200) {
        setSubmitStatus("success");
        setFormData({
          name: "", email: "", mobile: "", qualifications: "", experience: "", applyForPost: "", resume: null,
        });
      }

    } catch (error) {
      alert("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-sans mt-9 relative">

      {/* LANGUAGE SWITCHER */}
      <div className="flex justify-end mb-6 top-30 fixed right-10 z-40">
        <div className="flex bg-white rounded-full p-1 shadow-lg ">
          <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${language === 'en'
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
            : 'text-gray-600 hover:text-blue-600'}`} onClick={() => setLanguage('en')}
          > 🇬🇧 English
          </button>
          <button className={`px-6 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${language === 'hi'
            ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md' : 'text-gray-600 hover:text-amber-600  '}`}
            onClick={() => setLanguage('hi')}  > 🇮🇳 हिंदी
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img src={careersImage} alt="Careers" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-900/70"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{t.heroTitle}</h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8">{t.heroDesc}</p>
          <a href="#apply" className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition">{t.ctaButton}</a>
        </div>
      </section>

      {/* VISION & CRITERIA SECTION (NEW CONTENT ADDED HERE) */}
      <section className="py-20 px-6 max-w-5xl mx-auto border-b border-slate-100">
        <div className="text-center md:text-left space-y-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-700">{t.visionTitle}</h2>
          <p className="text-lg md:text-xl leading-relaxed text-slate-700 italic border-l-4 border-indigo-600 pl-6">
            "{t.visionDesc1}"
          </p>
          <p className="text-lg text-slate-600">
            {t.visionDesc2}
          </p>

          <div className="bg-slate-50 p-8 rounded-3xl mt-10">
            <h3 className="text-2xl font-bold mb-6 text-slate-800">{t.criteriaTitle}</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {t.criteria.map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-lg text-slate-700 font-medium">
                  <div className="h-2 w-2 bg-indigo-600 rounded-full"></div>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-indigo-600 font-bold text-xl">{t.inviteText}</p>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM SECTION */}
      <section id="apply" className="py-16 bg-slate-50 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-10 text-slate-800">{t.formHeader}</h2>

          {submitStatus === "success" ? (
            <div className="text-center space-y-4">
              <CheckCircle className="mx-auto text-green-500" size={64} />
              <p className="text-2xl font-bold">Applied Successfully!</p>
              <button onClick={() => setSubmitStatus(null)} className="text-indigo-600 font-medium">Submit another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <span>Full Name *</span>
                  <input required type="text" placeholder="Full Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-indigo-500 outline-none" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />

                </div>
                <div>
                  <span>Email*</span>
                  <input required type="email" placeholder="Email" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-indigo-500 outline-none" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />

                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <span>Phone Number*</span>
                  <input required type="tel" pattern="[0-9]*" inputMode="numeric" maxLength={10} placeholder="Phone Number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-indigo-500 outline-none" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, "") })} />

                </div>
                <div>
                  <span>Applying For Post*</span>
                  <input required type="text" placeholder="Applying For (Post)" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-indigo-500 outline-none" value={formData.applyForPost} onChange={(e) => setFormData({ ...formData, applyForPost: e.target.value })} />

                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <span>Qualifications*</span>
                  <input type="text" placeholder="Qualifications" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-indigo-500 outline-none" value={formData.qualifications} onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })} />
                </div>
                <div>
                  <span>Experience*</span>
                  <input type="text" placeholder="Experience (years)" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-indigo-500 outline-none" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />

                </div>
              </div>
              <div className="relative border-2 border-dashed border-slate-200 p-8 text-center rounded-2xl hover:border-indigo-400 transition">
                <input required type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => setFormData({ ...formData, resume: e.target.files[0] })} />
                <Upload className="mx-auto text-slate-400 mb-2" />
                <p className="text-slate-500">{formData.resume ? formData.resume.name : "Upload Resume (PDF)"}</p>
              </div>

              <button disabled={isSubmitting} type="submit" className={'w-full cursor-pointer bg-indigo-600 text-white p-4 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2'}>
                {isSubmitting ? "Processing..." : <>{t.formHeader} <Send size={18} /></>}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900">{t.teamTitle}</h2>
            <p className="text-slate-500 mt-3">{t.teamDesc}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
  {teamMembers.map((item) => (
    <a
      key={item.id}
      href={item.Portfolio}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="flex flex-col items-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group">
        <div className="relative">
          <img
            src={item.image}
            alt={item.name}
            className="h-40 w-40 rounded-full object-cover border-4 border-white shadow-md group-hover:scale-105 transition-transform"
          />
          <div className="absolute bottom-2 right-2 bg-indigo-600 h-6 w-6 rounded-full border-2 border-white"></div>
        </div>

        <div className="mt-5 text-center">
          <h3 className="font-bold text-xl text-slate-800">
            {item.name}
          </h3>
          <p className="text-indigo-600 font-medium text-sm mt-1 uppercase tracking-wide">
            {language === "en" ? item.role.en : item.role.hi}
          </p>
        </div>
      </div>
    </a>
  ))}
</div>

        </div>
      </section>

    </div>
  );
};

export default Careers;