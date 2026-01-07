/* --- script.js --- */

document.addEventListener('DOMContentLoaded', function() {
    // 1. Initialize Animations
    AOS.init({ duration: 800, once: true });

    // 2. Load Saved Language
    const savedLang = localStorage.getItem('nawlakheLang') || 'en';
    applyLanguage(savedLang);

    // 3. Initialize FAQ Logic
    initFAQ();
});

// Toggle Mobile Menu
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// FAQ Accordion
function initFAQ() {
    const faqs = document.querySelectorAll('.faq-question');
    faqs.forEach(faq => {
        faq.addEventListener('click', () => {
            const item = faq.parentElement;
            item.classList.toggle('active');
        });
    });
}

// Form to WhatsApp Logic
function sendToWhatsapp(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const type = document.getElementById('type').value;
    const msg = document.getElementById('message').value;

    const text = `*New Solar Enquiry*%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Type:* ${type}%0A*Message:* ${msg}`;
    // Replace with your actual number
    window.open(`https://wa.me/919579892991?text=${text}`, '_blank');
}

// Translation Dictionary
const translations = {
    en: {
        navHome: "Home", navAbout: "About Us", navServices: "Services", navGallery: "Gallery", navContact: "Contact", navQuote: "Get Quote",
        heroTitle: "Solar Lava<br>Vij Billa Pasun Mukt Vha",
        heroSub: "Get Solar System via Bank Loan for just ₹10k!",
        btnBook: "Book Site Visit", btnPlans: "View Plans",
        welcomeTitle: "We Provide Best Solar Solutions",
        welcomeText: "Nawlakhe Solar is Dharni's leading provider. We handle everything from loan to installation.",
        ctaTitle: "Ready to Switch?", ctaText: "Get a free quotation today.", ctaBtn: "Call Now",
        aboutHeader: "About Nawlakhe Solar",
        whoWeAre: "Who We Are",
        aboutMainText: "Nawlakhe Solar is a pioneer in renewable energy in the Amravati district. Led by Sanskar Nawlakhe, we are dedicated to empowering homes and businesses.",
        visionTitle: "Our Vision", visionText: "To make every home in Dharni self-sufficient with green energy.",
        missionTitle: "Our Mission", missionText: "Providing affordable, high-quality solar solutions with best-in-class service.",
        whyUsHeader: "Why Choose Us?",
        why1: "Paperwork Support", why2: "Bank Loan Assistance", why3: "Lifetime Support",
        servHeader: "Our Services",
        servResTitle: "Residential Solar", servResDesc: "Eliminate your home electricity bill. Subsidy available.",
        servComTitle: "Commercial Solar", servComDesc: "Reduce overheads for shops, hotels, and hospitals.",
        servPumpTitle: "Solar Pumps", servPumpDesc: "Water your farms without electricity connection.",
        servCleanTitle: "Cleaning Service", servCleanDesc: "Professional cleaning to maintain efficiency.",
        tableTitle: "Solar vs Grid Electricity",
        thFeature: "Feature", thSolar: "Solar System", thGrid: "Regular Grid",
        tdBill: "Monthly Bill", tdZero: "Zero / Minimal", tdHigh: "Very High & Rising",
        tdReliable: "Reliability", tdHighRel: "High (25 Yrs)", tdLowRel: "Power Cuts",
        faqHeader: "Frequently Asked Questions",
        q1: "How much subsidy can I get?", a1: "Under PM Surya Ghar, you can get up to ₹78,000 subsidy.",
        q2: "Is bank loan available?", a2: "Yes, we assist with easy bank loans with low interest.",
        q3: "How much space is needed?", a3: "Approximately 100 sq.ft per 1kW of solar capacity.",
        contactHeader: "Get In Touch", formTitle: "Send Enquiry", formBtn: "Send via WhatsApp",
        addrTitle: "Address", addrText: "Opp. Bus Stand, Madhuban Hotel, Dharni."
    },
    mr: {
        navHome: "मुख्य", navAbout: "आमच्याबद्दल", navServices: "सेवा", navGallery: "गॅलरी", navContact: "संपर्क", navQuote: "कोट मिळवा",
        heroTitle: "सोलर लावा<br>विज बिला पासुन मुक्त व्हा",
        heroSub: "आता फक्त 10 हजार रु. भरून BANK मार्फत मिळवा सोलर सिस्टिम!",
        btnBook: "साईट व्हिजिट करा", btnPlans: "प्लॅन्स पहा",
        welcomeTitle: "आम्ही सर्वोत्तम सौर सेवा देतो",
        welcomeText: "नवलाखे सोलर ही धारणीमधील आघाडीची कंपनी आहे. आम्ही कागदपत्रांपासून ते फिटिंगपर्यंत सर्व मदत करतो.",
        ctaTitle: "सोलरसाठी तयार आहात?", ctaText: "मोफत कोटेशन मिळवा.", ctaBtn: "कॉल करा",
        aboutHeader: "नवलाखे सोलर बद्दल",
        whoWeAre: "आम्ही कोण आहोत",
        aboutMainText: "संस्कार नवलाखे यांच्या नेतृत्वाखाली, आम्ही अमरावती जिल्ह्यात स्वच्छ ऊर्जा पोहोचवण्यासाठी कटिबद्ध आहोत.",
        visionTitle: "आमची दृष्टी (Vision)", visionText: "धारणीमधील प्रत्येक घर स्वयंपूर्ण आणि वीज बिल मुक्त करणे.",
        missionTitle: "आमचे ध्येय (Mission)", missionText: "उत्तम दर्जाचे सोलर आणि उत्कृष्ट सर्व्हिस देणे.",
        whyUsHeader: "आम्हीच का?",
        why1: "कागदपत्र मदत", why2: "बँक लोन सुविधा", why3: "कायमस्वरूपी सपोर्ट",
        servHeader: "आमच्या सेवा",
        servResTitle: "घरगुती सोलर", servResDesc: "वीज बिल शून्य करा. सबसिडी उपलब्ध.",
        servComTitle: "व्यावसायिक सोलर", servComDesc: "दुकाने आणि हॉटेलसाठी उत्तम.",
        servPumpTitle: "कृषी पंप", servPumpDesc: "विजेशिवाय शेतीला पाणी द्या.",
        servCleanTitle: "क्लीनिंग सर्व्हिस", servCleanDesc: "पॅनल स्वच्छ ठेवण्यासाठी सर्व्हिस.",
        tableTitle: "सोलर आणि साधी वीज यातील फरक",
        thFeature: "वैशिष्ट्य", thSolar: "सोलर सिस्टम", thGrid: "साधी वीज (Grid)",
        tdBill: "महिन्याचे बिल", tdZero: "शून्य / नगण्य", tdHigh: "खूप जास्त",
        tdReliable: "खात्री", tdHighRel: "२५ वर्षे गॅरंटी", tdLowRel: "पॉवर कट समस्या",
        faqHeader: "नेहमी विचारले जाणारे प्रश्न",
        q1: "सबसिडी किती मिळते?", a1: "पीएम सूर्यघर योजनेअंतर्गत ७८,००० पर्यंत सबसिडी मिळते.",
        q2: "बँक लोन मिळेल का?", a2: "होय, आम्ही कमी व्याजावर लोन मिळवून देण्यास मदत करतो.",
        q3: "जागा किती लागते?", a3: "साधारणपणे १ किलोवॅट साठी १०० स्क्वेअर फूट जागा लागते.",
        contactHeader: "संपर्क साधा", formTitle: "चौकशी करा", formBtn: "व्हॉट्सॲप मेसेज करा",
        addrTitle: "पत्ता", addrText: "बस स्टँडसमोर, मधुबन हॉटेल, धारणी."
    }
};

// Switch Language
function toggleLang() {
    const current = localStorage.getItem('nawlakheLang') === 'mr' ? 'en' : 'mr';
    localStorage.setItem('nawlakheLang', current);
    applyLanguage(current);
}

// Apply Translation
function applyLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(elem => {
        const key = elem.getAttribute('data-key');
        if (translations[lang][key]) elem.innerHTML = translations[lang][key];
    });
    const btn = document.querySelector('.lang-btn');
    if (btn) btn.innerText = lang === 'mr' ? 'EN / MR' : 'MR / EN';
}