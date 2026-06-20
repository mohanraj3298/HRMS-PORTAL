import i18next, { InitOptions } from "i18next";
import { initReactI18next } from "react-i18next";
import translationEnglish from "./translations/en.json";
import translationFrench from "./translations/fr.json";

const i18nextOptionsClientSide: InitOptions = {
  resources: {
    en: {
      translation: translationEnglish,
    },
    fr: {
      translation: translationFrench,
    },
  },
  lng: "en",
  fallbackLng: "en",
  debug: false,
  defaultNS: "translation",
  react: {
    useSuspense: false,
  },
  interpolation: {
    escapeValue: false,
  },
};

i18next.use(initReactI18next).init(i18nextOptionsClientSide);
export default i18next;
