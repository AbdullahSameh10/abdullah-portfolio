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



const NAMESPACES = [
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
] as const;

// Arabic and French are loaded on demand so English visitors do not download them.
const localeLoaders = import.meta.glob("../locales/{ar,fr}/*.json", {
  import: "default",
}) as Record<string, () => Promise<Record<string, unknown>>>;

const loadedLanguages = new Set<string>(["en"]);

const loadLanguage = async (language?: string) => {
  const code = (language ?? "en").split("-")[0];

  if (loadedLanguages.has(code)) return;

  await Promise.all(
    NAMESPACES.map(async (namespace) => {
      const loader = localeLoaders[`../locales/${code}/${namespace}.json`];

      if (!loader) return;

      i18n.addResourceBundle(code, namespace, await loader(), true, true);
    }),
  );

  loadedLanguages.add(code);
};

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

const originalChangeLanguage = i18n.changeLanguage.bind(i18n);

i18n.changeLanguage = async (language, callback) => {
  await loadLanguage(language);
  return originalChangeLanguage(language, callback);
};

export const i18nReady = (async () => {
  const detected = i18n.language;

  if (detected && !loadedLanguages.has(detected.split("-")[0])) {
    await loadLanguage(detected);
    await i18n.changeLanguage(detected);
  }
})().catch(() => undefined);

export default i18n;
