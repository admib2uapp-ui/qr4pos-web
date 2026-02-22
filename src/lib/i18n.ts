import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Update html lang attribute on language change
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        features: "Features",
        download: "Download",
        login: "Login",
        logout: "Logout",
        dashboard: "Dashboard",
      },
      hero: {
        badge: "Live Transaction Alerts",
        title_start: "The Smart Way to",
        title_end: "Accept Payments",
        description: "QR POS Soundbox provides instant audio confirmation for every payment. Secure, fast, and reliable for your business.",
        get_started: "Get Started",
        download_app: "Download App",
        payment_received: "Payment Received",
      },
      features: {
        title: "Why Choose QR POS?",
        subtitle: "Everything you need to manage your business payments efficiently.",
        instant_alerts: {
          title: "Instant Audio Alerts",
          desc: "Never miss a payment with loud and clear voice notifications in real-time.",
        },
        secure_transactions: {
          title: "Secure Transactions",
          desc: "Bank-grade security ensures your money and data are always protected.",
        },
        easy_management: {
          title: "Easy App Management",
          desc: "Track all your transactions, settlements, and reports from one simple app.",
        },
      },
      download: {
        title: "Download the App Today",
        subtitle: "Get full control over your business payments. Available on iOS and Android.",
        app_store: "App Store",
        google_play: "Google Play",
        get_it_on: "GET IT ON",
        download_on: "Download on the",
      },
      footer: {
        rights: "© 2026 QR POS Soundbox. All rights reserved.",
      },
      login: {
        back_home: "Back to Home",
        welcome: "Welcome Back",
        subtitle: "Sign in to view your transactions",
        subtitle_signup: "Create an account to get started",
        create_account: "Create Account",
        email_label: "Email",
        email_placeholder: "Enter your email",
        username_label: "Username / Merchant ID",
        username_placeholder: "Enter your ID",
        password_label: "Password",
        confirm_password_label: "Confirm Password",
        remember_me: "Remember me",
        forgot_password: "Forgot Password?",
        sign_in: "Sign In",
        sign_up: "Sign Up",
        no_account: "Don't have an account?",
        have_account: "Already have an account?",
      },
      dashboard: {
        total_balance: "Total Balance",
        today: "Today",
        quick_actions: "Quick Actions",
        download_report: "Download Report",
        daily_settlement: "Daily Settlement",
        recent_transactions: "Recent Transactions",
        search_placeholder: "Search transactions...",
        no_transactions: "No transactions found matching your search.",
        table: {
          id: "Transaction ID",
          sender: "Sender",
          date_time: "Date & Time",
          status: "Status",
          amount: "Amount",
          reference: "Reference",
        },
        status: {
          success: "Success",
          pending: "Pending",
          failed: "Failed",
          cancelled: "Cancelled",
        },
        actions: {
          print: "Print",
          share_whatsapp: "Share via WhatsApp",
          dispute: "Dispute Transaction",
          dispute_reason: "Reason for Dispute",
          close: "Close",
          helpdesk_whatsapp: "Helpdesk WhatsApp",
          submit_helpdesk: "Submit to Helpdesk",
        },
      },
    },
  },
  si: {
    translation: {
      nav: {
        home: "මුල් පිටුව",
        features: "විශේෂාංග",
        download: "බාගන්න",
        login: "ඇතුල් වන්න",
        logout: "පිටවන්න",
        dashboard: "මෙවලම් පුවරුව",
      },
      hero: {
        badge: "සජීවී ගනුදෙනු දැනුම්දීම්",
        title_start: "ගෙවීම් භාර ගැනීමට",
        title_end: "බුද්ධිමත් ක්‍රමය",
        description: "QR POS Soundbox සෑම ගෙවීමක් සඳහාම ක්ෂණික හඬ තහවුරු කිරීමක් සපයයි. ඔබේ ව්‍යාපාරය සඳහා ආරක්ෂිත, වේගවත් සහ විශ්වාසදායකයි.",
        get_started: "ආරම්භ කරන්න",
        download_app: "යෙදුම බාගන්න",
        payment_received: "ගෙවීම ලැබුණි",
      },
      features: {
        title: "QR POS තෝරා ගන්නේ ඇයි?",
        subtitle: "ඔබේ ව්‍යාපාරික ගෙවීම් කාර්යක්ෂමව කළමනාකරණය කිරීමට ඔබට අවශ්‍ය සියල්ල.",
        instant_alerts: {
          title: "ක්ෂණික හඬ දැනුම්දීම්",
          desc: "තත්‍ය කාලීනව පැහැදිලි හඬ දැනුම්දීම් සමඟ කිසි විටෙකත් ගෙවීමක් මග හරින්න එපා.",
        },
        secure_transactions: {
          title: "ආරක්ෂිත ගනුදෙනු",
          desc: "බැංකු මට්ටමේ ආරක්ෂාව ඔබේ මුදල් සහ දත්ත සැමවිටම ආරක්ෂා කර ඇති බව සහතික කරයි.",
        },
        easy_management: {
          title: "පහසු යෙදුම් කළමනාකරණය",
          desc: "ඔබගේ සියලු ගනුදෙනු, පියවීම් සහ වාර්තා එක් සරල යෙදුමකින් නිරීක්ෂණය කරන්න.",
        },
      },
      download: {
        title: "අදම යෙදුම බාගන්න",
        subtitle: "ඔබේ ව්‍යාපාරික ගෙවීම් පිළිබඳ පූර්ණ පාලනය ලබා ගන්න. iOS සහ Android මත ලබා ගත හැක.",
        app_store: "App Store",
        google_play: "Google Play",
        get_it_on: "ලබාගන්න",
        download_on: "බාගන්න",
      },
      footer: {
        rights: "© 2026 QR POS Soundbox. සියලුම හිමිකම් ඇවිරිණි.",
      },
      login: {
        back_home: "මුල් පිටුවට",
        welcome: "නැවත සාදරයෙන් පිළිගනිමු",
        subtitle: "ඔබගේ ගනුදෙනු බැලීමට ඇතුල් වන්න",
        subtitle_signup: "ආරම්භ කිරීමට ගිණුමක් සාදන්න",
        create_account: "ගිණුම සාදන්න",
        email_label: "විද්‍යුත් තැපෑල",
        email_placeholder: "ඔබගේ විද්‍යුත් තැපෑල ඇතුළත් කරන්න",
        username_label: "පරිශීලක නාමය / වෙළඳ හැඳුනුම්පත",
        username_placeholder: "ඔබගේ හැඳුනුම්පත ඇතුළත් කරන්න",
        password_label: "මුරපදය",
        confirm_password_label: "මුරපදය තහවුරු කරන්න",
        remember_me: "මාව මතක තබාගන්න",
        forgot_password: "මුරපදය අමතකද?",
        sign_in: "ඇතුල් වන්න",
        sign_up: "ලියාපදිංචි වන්න",
        no_account: "ගිණුමක් නැද්ද?",
        have_account: "දැනටමත් ගිණුමක් තිබේද?",
      },
      dashboard: {
        total_balance: "මුළු ශේෂය",
        today: "අද",
        quick_actions: "ක්ෂණික ක්‍රියා",
        download_report: "වාර්තාව බාගන්න",
        daily_settlement: "දෛනික පියවීම",
        recent_transactions: "මෑත ගනුදෙනු",
        search_placeholder: "ගනුදෙනු සොයන්න...",
        no_transactions: "ඔබගේ සෙවීමට ගැලපෙන ගනුදෙනු හමු නොවීය.",
        table: {
          id: "ගනුදෙනු අංකය",
          sender: "එවන්නා",
          date_time: "දිනය සහ වේලාව",
          status: "තත්වය",
          amount: "මුදල",
          reference: "යොමුව",
        },
        status: {
          success: "සාර්ථකයි",
          pending: "බලාපොරොත්තුවෙන්",
          failed: "අසාර්ථකයි",
          cancelled: "අවලංගු කරන ලදී",
        },
        actions: {
          print: "මුද්‍රණය",
          share_whatsapp: "WhatsApp හරහා බෙදාගන්න",
          dispute: "ගනුදෙනුව ආභාෂයට පත් කරන්න",
          dispute_reason: "ආභාෂයට පත් කිරීමේ හේතුව",
          close: "වසන්න",
          helpdesk_whatsapp: "උදව් මධ්‍යස්ථානය WhatsApp",
          submit_helpdesk: "උදව් මධ්‍යස්ථානයට ඉදිරිපත් කරන්න",
        },
      },
    },
  },
  ta: {
    translation: {
      nav: {
        home: "முகப்பு",
        features: "அம்சங்கள்",
        download: "பதிவிறக்கம்",
        login: "உள்நுழைய",
        logout: "வெளியேறு",
        dashboard: "டாஷ்போர்டு",
      },
      hero: {
        badge: "நேரடி பரிவர்த்தனை அறிவிப்புகள்",
        title_start: "பணம் பெற",
        title_end: "சிறந்த வழி",
        description: "QR POS Soundbox ஒவ்வொரு கட்டணத்திற்கும் உடனடி ஆடியோ உறுதிப்படுத்தலை வழங்குகிறது. உங்கள் வணிகத்திற்கு பாதுகாப்பானது, வேகமானது மற்றும் நம்பகமானது.",
        get_started: "தொடங்குங்கள்",
        download_app: "செயலியைப் பதிவிறக்கவும்",
        payment_received: "பணம் பெறப்பட்டது",
      },
      features: {
        title: "QR POS ஐ ஏன் தேர்வு செய்ய வேண்டும்?",
        subtitle: "உங்கள் வணிகக் கட்டணங்களை திறம்பட நிர்வகிக்க உங்களுக்குத் தேவையான அனைத்தும்.",
        instant_alerts: {
          title: "உடனடி ஆடியோ அறிவிப்புகள்",
          desc: "நிகழ்நேரத்தில் உரத்த மற்றும் தெளிவான குரல் அறிவிப்புகளுடன் கட்டணத்தைத் தவறவிடாதீர்கள்.",
        },
        secure_transactions: {
          title: "பாதுகாப்பான பரிவர்த்தனைகள்",
          desc: "வங்கி தரப் பாதுகாப்பு உங்கள் பணம் மற்றும் தரவு எப்போதும் பாதுகாக்கப்படுவதை உறுதி செய்கிறது.",
        },
        easy_management: {
          title: "எளிதான செயலி மேலாண்மை",
          desc: "உங்கள் அனைத்து பரிவர்த்தனைகள், தீர்வுகள் மற்றும் அறிக்கைகளை ஒரு எளிய செயலியில் கண்காணிக்கவும்.",
        },
      },
      download: {
        title: "இன்றே செயலியைப் பதிவிறக்கவும்",
        subtitle: "உங்கள் வணிகக் கட்டணங்களின் முழுக் கட்டுப்பாட்டைப் பெறுங்கள். iOS மற்றும் Android இல் கிடைக்கிறது.",
        app_store: "App Store",
        google_play: "Google Play",
        get_it_on: "இல் பெறவும்",
        download_on: "இல் பதிவிறக்கவும்",
      },
      footer: {
        rights: "© 2026 QR POS Soundbox. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
      },
      login: {
        back_home: "முகப்புக்குத் திரும்பு",
        welcome: "மீண்டும் வருக",
        subtitle: "உங்கள் பரிவர்த்தனைகளைப் பார்க்க உள்நுழையவும்",
        subtitle_signup: "தொடங்க ஒரு கணக்கை உருவாக்குங்கள்",
        create_account: "கணக்கை உருவாக்கு",
        email_label: "மின்னஞ்சல்",
        email_placeholder: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
        username_label: "பயனர் பெயர் / வணிக ஐடி",
        username_placeholder: "உங்கள் ஐடியை உள்ளிடவும்",
        password_label: "கடவுச்சொல்",
        confirm_password_label: "கடவுச்சொல்லை உறுதிப்படுத்து",
        remember_me: "என்னை நினைவில் கொள்",
        forgot_password: "கடவுச்சொல்லை மறந்துவிட்டீர்களா?",
        sign_in: "உள்நுழைய",
        sign_up: "பதிவு செய்ய",
        no_account: "கணக்கு இல்லையா?",
        have_account: "ஏற்கனவே கணக்கு உள்ளதா?",
      },
      dashboard: {
        total_balance: "மொத்த இருப்பு",
        today: "இன்று",
        quick_actions: "விரைவுச் செயல்கள்",
        download_report: "அறிக்கையைப் பதிவிறக்கவும்",
        daily_settlement: "நாளாந்த தீர்வு",
        recent_transactions: "சமீபத்திய பரிவர்த்தனைகள்",
        search_placeholder: "பரிவர்த்தனைகளைத் தேடுங்கள்...",
        no_transactions: "உங்கள் தேடலுக்குப் பொருத்தமான பரிவர்த்தனைகள் எதுவும் இல்லை.",
        table: {
          id: "பரிவர்த்தனை ஐடி",
          sender: "அனுப்புநர்",
          date_time: "தேதி & நேரம்",
          status: "நிலை",
          amount: "தொகை",
          reference: "குறிப்பு",
        },
        status: {
          success: "வெற்றி",
          pending: "நிலுவையில்",
          failed: "தோல்வி",
          cancelled: "ரத்து செய்யப்பட்டது",
        },
        actions: {
          print: "அச்சிடு",
          share_whatsapp: "WhatsApp வழியாக பகிர்",
          dispute: "பரிவர்த்தனை தகராறு",
          dispute_reason: "தகராறுக்கான காரணம்",
          close: "மூடு",
          helpdesk_whatsapp: "உதவி மையம் WhatsApp",
          submit_helpdesk: "உதவி மையத்திற்கு சமர்ப்பி",
        },
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
