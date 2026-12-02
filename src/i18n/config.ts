import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import LanguageDetector from "i18next-browser-languagedetector";

import enCommon from "@Locales/en/common.json";
import enNavbar from "@Locales/en/navbar.json";
import enTheme from "@Locales/en/theme.json";
import enHero from "@Locales/en/hero.json";
import enAbout from "@Locales/en/about.json";
import enSkills from "@Locales/en/skills.json";
import enProjects from "@Locales/en/projects.json";
import enServices from "@Locales/en/services.json";
import enExperience from "@Locales/en/experience.json";
import enCertificates from "@Locales/en/certificates.json";
import enContact from "@Locales/en/contact.json";
import enFooter from "@Locales/en/footer.json";

import arCommon from "@Locales/ar/common.json";
import arNavbar from "@Locales/ar/navbar.json";
import arTheme from "@Locales/ar/theme.json";
import arHero from "@Locales/ar/hero.json";
import arAbout from "@Locales/ar/about.json";
import arSkills from "@Locales/ar/skills.json";
import arProjects from "@Locales/ar/projects.json";
import arServices from "@Locales/ar/services.json";
import arExperience from "@Locales/ar/experience.json";
import arCertificates from "@Locales/ar/certificates.json";
import arContact from "@Locales/ar/contact.json";
import arFooter from "@Locales/ar/footer.json";

import frCommon from "@Locales/fr/common.json";
import frNavbar from "@Locales/fr/navbar.json";
import frTheme from "@Locales/fr/theme.json";
import frHero from "@Locales/fr/hero.json";
import frAbout from "@Locales/fr/about.json";
import frSkills from "@Locales/fr/skills.json";
import frProjects from "@Locales/fr/projects.json";
import frServices from "@Locales/fr/services.json";
import frExperience from "@Locales/fr/experience.json";
import frCertificates from "@Locales/fr/certificates.json";
import frContact from "@Locales/fr/contact.json";
import frFooter from "@Locales/fr/footer.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
        navbar: enNavbar,
        theme: enTheme,
        hero: enHero,
        about: enAbout,
        skills: enSkills,
        projects: enProjects,
        services: enServices,
        experience: enExperience,
        certificates: enCertificates,
        contact: enContact,
        footer: enFooter,
      },

      ar: {
        common: arCommon,
        navbar: arNavbar,
        theme: arTheme,
        hero: arHero,
        about: arAbout,
        skills: arSkills,
        projects: arProjects,
        services: arServices,
        experience: arExperience,
        certificates: arCertificates,
        contact: arContact,
        footer: arFooter,
      },

      fr: {
        common: frCommon,
        navbar: frNavbar,
        theme: frTheme,
        hero: frHero,
        about: frAbout,
        skills: frSkills,
        projects: frProjects,
        services: frServices,
        experience: frExperience,
        certificates: frCertificates,
        contact: frContact,
        footer: frFooter,
      },
    },

    defaultNS: "common",
    ns: [
      "common",
      "navbar",
      "theme",
      "hero",
      "about",
      "skills",
      "projects",
      "services",
      "experience",
      "certificates",
      "contact",
      "footer",
    ],

    fallbackLng: "en",
    supportedLngs: ["en", "ar", "fr"],
    nonExplicitSupportedLngs: true,
    load: "languageOnly",

    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

const applyDocumentLanguage = (language?: string) => {
  const code = (language ?? "en").split("-")[0];

  document.documentElement.lang = code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
};

applyDocumentLanguage(i18n.resolvedLanguage ?? i18n.language);

i18n.on("languageChanged", () => {
  applyDocumentLanguage(i18n.resolvedLanguage ?? i18n.language);
});

export default i18n;
