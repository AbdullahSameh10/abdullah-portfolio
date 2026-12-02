import { useTranslation } from "react-i18next";
import { m as motion, useReducedMotion } from "framer-motion";
import { Clock, Globe, PenTool, Wrench, LayoutTemplate } from "lucide-react";

import { Container, Section, SectionDivider } from "@Components/layout";
import { SectionHeading } from "@Components/ui";

const items = [
  { key: "landing", icon: LayoutTemplate },
  { key: "business", icon: Globe },
  { key: "figma", icon: PenTool },
  { key: "fixes", icon: Wrench },
] as const;

export default function Services() {
  const { t } = useTranslation("services");
  const shouldReduceMotion = useReducedMotion();
  const steps = t("process.steps", { returnObjects: true }) as string[];

  return (
    <Section
      id="services"
      aria-labelledby="services-title"
      className="relative"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-400/10" />

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-400/10" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.045)_1px,transparent_1px)] [background-size:32px_32px] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.04)_1px,transparent_1px)]" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {items.map(({ key, icon: Icon }, index) => (
            <motion.article
              key={key}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Icon size={22} strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {t(`items.${key}.description`)}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
                <Clock size={14} aria-hidden="true" />
                {t(`items.${key}.time`)}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-center text-xl font-semibold text-slate-900 dark:text-white">
            {t("process.title")}
          </h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={i}
                className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
              >
                <span className="mb-2 block text-2xl font-bold text-sky-500">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </Container>
      <SectionDivider className="!absolute bottom-2 left-0 right-0 lg:-bottom-[14px]" />
    </Section>
  );
}
