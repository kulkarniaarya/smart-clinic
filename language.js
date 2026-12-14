
const translations = {
    "Smart Care Clinic": "स्मार्ट केअर क्लिनिक",
    "Digital Token & Queue Management": "डिजिटल टोकन व रुग्ण व्यवस्थापन",
    "Live Queue Status": "सध्याची रुग्णांची रांग",
    "Currently Consulting": "सध्या तपासणी सुरू",
    "Estimated waiting time may vary.": "प्रतीक्षा वेळ बदलू शकतो.",
    "Book Your Token": "आपले टोकन बुक करा",
    "Book from home. Save your time.": "घरबसल्या टोकन बुक करा.",
    "Patient Name": "रुग्णाचे नाव",
    "Mobile Number": "मोबाईल नंबर",
    "Reason for Visit": "भेटीचे कारण",
    "Select visit type": "भेटीचा प्रकार निवडा",
    "General Check-up": "सामान्य तपासणी",
    "Follow-up": "पुन्हा तपासणी",
    "Consultation": "वैद्यकीय सल्ला",
    "Other": "इतर",
    "Book My Token": "टोकन बुक करा",
    "Track Your Token": "आपले टोकन तपासा",
    "Track Status": "स्थिती तपासा",
    "How It Works": "हे कसे काम करते?",
    "Clinic Management": "क्लिनिक व्यवस्थापन",
    "Receptionist Dashboard": "रिसेप्शन डॅशबोर्ड",
    "Enter full name": "पूर्ण नाव टाका",
    "Enter mobile number": "मोबाईल नंबर टाका",
    "Enter token number": "टोकन नंबर टाका",
    "1. Book your token online.": "१. ऑनलाइन टोकन बुक करा.",
    "2. Receive your token number.": "२. आपला टोकन नंबर मिळवा.",
    "3. Check your waiting status.": "३. प्रतीक्षा स्थिती तपासा.",
    "4. Visit the clinic when your turn approaches.": "४. नंबर जवळ आल्यावर क्लिनिकमध्ये या."
};

const elements = document.querySelectorAll(
    "h1, h2, p, label, button, option, a, input"
);

const originalTexts = [];

elements.forEach(element => {

    const isInput = element.tagName === "INPUT";

    const original = isInput
        ? element.placeholder
        : element.textContent.trim();

    if (translations[original]) {
        originalTexts.push({
            element,
            original,
            isInput
        });
    }
});

function setLanguage(lang) {

    document.documentElement.lang = lang;

    originalTexts.forEach(item => {

        const value = lang === "mr"
            ? translations[item.original]
            : item.original;

        if (item.isInput) {
            item.element.placeholder = value;
        } else {
            item.element.textContent = value;
        }
    });

    localStorage.setItem("clinicLanguage", lang);
}

const languageBox = document.createElement("div");

languageBox.style.cssText =
    "display:flex;justify-content:center;gap:10px;margin-bottom:20px;";

languageBox.innerHTML = `
    <button type="button"
        style="width:auto;margin:0;padding:8px 20px;"
        onclick="setLanguage('en')">
        English
    </button>

    <button type="button"
        style="width:auto;margin:0;padding:8px 20px;"
        onclick="setLanguage('mr')">
        मराठी
    </button>
`;

document.querySelector("header")
    .prepend(languageBox);

setLanguage(
    localStorage.getItem("clinicLanguage") || "en"
);
                 
