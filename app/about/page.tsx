"use client";

import {
  Target,
  Lightbulb,
  GraduationCap,
  HeartHandshake,
  MapPin,
  BookOpen,
  Mail,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { useLanguage } from "@/components/language-provider";

interface StatItem {
  value: string;
  label: string;
}

interface PrincipleItem {
  icon: typeof Target;
  title: string;
  description: string;
}

interface ContactInfoItem {
  icon: typeof MapPin;
  label: string;
  primary: string;
  secondary: string;
}

export default function AboutPage() {
  const { locale, t } = useLanguage();

  const statsLocalized: Record<typeof locale, StatItem[]> = {
    kz: [
      { value: "4", label: "Зертхана модулі" },
      { value: "3+", label: "Сенсорлық арна" },
      { value: "100%", label: "Қазақ тілінде" },
      { value: "24/7", label: "Қолжетімді" },
    ],
    ru: [
      { value: "4", label: "Модуля лаборатории" },
      { value: "3+", label: "Сенсорных канала" },
      { value: "100%", label: "На казахском языке" },
      { value: "24/7", label: "Доступно" },
    ],
    en: [
      { value: "4", label: "Lab Modules" },
      { value: "3+", label: "Sensory Channels" },
      { value: "100%", label: "In Kazakh Language" },
      { value: "24/7", label: "Available" },
    ],
  };

  const principlesLocalized: Record<typeof locale, PrincipleItem[]> = {
    kz: [
      {
        icon: Target,
        title: "Зерттеу мақсаты",
        description:
          "Арнайы білім беру қажеттіліктері бар оқушыларға сенсорлық қабылдау арқылы биология пәнін оқытуда \"SenseLab\" виртуалды зертханасының педагогикалық тиімділігін анықтау.",
      },
      {
        icon: Lightbulb,
        title: "Ғылыми жаңалығы",
        description:
          "Мультисенсорлық оқытуға негізделген биология пәнін оқытудың түпнұсқа виртуалды білім беру ортасын әзірлеу. Педагогика, нейроғылым және биологияны біріктіру.",
      },
      {
        icon: GraduationCap,
        title: "Білім беру принциптері",
        description:
          "Визуализация, интерактивті модельдеу, аудио қолдау және тәжірибелік іс-шаралар. Оқушылардың когнитивті белсенділігіне әсері зерттелген.",
      },
      {
        icon: HeartHandshake,
        title: "Инклюзивтілік",
        description:
          "Арнайы білім беру қажеттіліктері бар оқушылардың қабылдау ерекшеліктерін ескеретін бейімделген цифрлық зертхана моделі ұсынылған.",
      },
    ],
    ru: [
      {
        icon: Target,
        title: "Цель исследования",
        description:
          "Определить педагогическую эффективность виртуальной лаборатории «SenseLab» при обучении биологии учащихся с особыми образовательными потребностями посредством сенсорного восприятия.",
      },
      {
        icon: Lightbulb,
        title: "Научная новизна",
        description:
          "Разработка оригинальной виртуальной образовательной среды для обучения биологии на основе мультисенсорного подхода. Объединение педагогики, нейронауки и биологии.",
      },
      {
        icon: GraduationCap,
        title: "Образовательные принципы",
        description:
          "Визуализация, интерактивное моделирование, аудиоподдержка и практические действия. Исследовано влияние на когнитивную активность учащихся.",
      },
      {
        icon: HeartHandshake,
        title: "Инклюзивность",
        description:
          "Предложена адаптированная модель цифровой лаборатории, учитывающая особенности восприятия учащихся с особыми образовательными потребностями.",
      },
    ],
    en: [
      {
        icon: Target,
        title: "Research Objective",
        description:
          "To determine the pedagogical effectiveness of the 'SenseLab' virtual laboratory in teaching biology to students with special educational needs through sensory perception.",
      },
      {
        icon: Lightbulb,
        title: "Scientific Innovation",
        description:
          "Development of an original virtual learning environment for teaching biology based on a multisensory approach. Integrating pedagogy, neuroscience, and biology.",
      },
      {
        icon: GraduationCap,
        title: "Educational Principles",
        description:
          "Visualization, interactive modeling, audio support, and practical activities. The impact on the cognitive activity of students has been studied.",
      },
      {
        icon: HeartHandshake,
        title: "Inclusivity",
        description:
          "An adapted digital laboratory model is proposed, taking into account the perception characteristics of students with special educational needs.",
      },
    ],
  };

  const contactInfoLocalized: Record<typeof locale, ContactInfoItem[]> = {
    kz: [
      {
        icon: MapPin,
        label: "Мекенжай",
        primary: "Narxoz University",
        secondary: "Restaurant and Hotel Business факультеті",
      },
      {
        icon: BookOpen,
        label: "Жоба",
        primary: "Ғылыми жоба",
        secondary: "\"SENSELAB - Биологияны сезін\" виртуалды зертхана жобасы",
      },
      {
        icon: Mail,
        label: "Электронды пошта",
        primary: "senselab@narxoz.kz",
        secondary: "Жұмыс күндері 9:00-18:00",
      },
    ],
    ru: [
      {
        icon: MapPin,
        label: "Адрес",
        primary: "Narxoz University",
        secondary: "Факультет Ресторанного и Гостиничного Бизнеса",
      },
      {
        icon: BookOpen,
        label: "Проект",
        primary: "Научный проект",
        secondary: "Проект виртуальной лаборатории «SENSELAB — Почувствуй биологию»",
      },
      {
        icon: Mail,
        label: "Электронная почта",
        primary: "senselab@narxoz.kz",
        secondary: "В рабочие дни 9:00-18:00",
      },
    ],
    en: [
      {
        icon: MapPin,
        label: "Address",
        primary: "Narxoz University",
        secondary: "Faculty of Restaurant and Hotel Business",
      },
      {
        icon: BookOpen,
        label: "Project",
        primary: "Scientific Project",
        secondary: "'SENSELAB - Feel the Biology' virtual laboratory project",
      },
      {
        icon: Mail,
        label: "Email Address",
        primary: "senselab@narxoz.kz",
        secondary: "Weekdays 9:00-18:00",
      },
    ],
  };

  const stats = statsLocalized[locale] || statsLocalized["kz"];
  const principles = principlesLocalized[locale] || principlesLocalized["kz"];
  const contactInfo = contactInfoLocalized[locale] || contactInfoLocalized["kz"];

  return (
    <>
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-16 lg:flex-row lg:items-start">
              {/* Left */}
              <div className="lg:w-1/2">
                <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                  {t("about.badge")}
                </span>

                <h1 className="font-display mt-3 text-balance text-4xl font-bold text-foreground sm:text-5xl">
                  {t("about.title")}
                </h1>

                <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                  {t("about.desc1")}
                </p>

                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {t("about.desc2")}
                </p>

                {/* Stats */}
                <div className="mt-10 grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-border bg-card p-5"
                    >
                      <p className="font-display text-3xl font-bold text-primary">
                        {stat.value}
                      </p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col gap-5 lg:w-1/2">
                {principles.map((principle, index) => (
                  <div
                    key={principle.title}
                    className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <principle.icon className="h-5 w-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-display text-sm font-bold text-primary">
                            0{index + 1}
                          </span>

                          <h3 className="font-display text-lg font-bold text-foreground">
                            {principle.title}
                          </h3>
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact section */}
        <section id="contact" className="bg-card px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-3xl border border-border bg-background p-8 sm:p-12">
              <div className="flex flex-col gap-12 lg:flex-row">
                {/* Left */}
                <div className="lg:w-1/2">
                  <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                    {t("about.contact.badge")}
                  </span>

                  <h2 className="font-display mt-3 text-balance text-3xl font-bold text-foreground">
                    {t("about.contact.title")}
                  </h2>

                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    {t("about.contact.desc")}
                  </p>

                  <div className="mt-8 flex flex-col gap-5">
                    {contactInfo.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-start gap-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <item.icon className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="font-medium text-foreground">
                            {item.primary}
                          </p>

                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.secondary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Team */}
                  <div className="mt-10 rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {t("about.authors.title")}
                    </h3>

                    <div className="mt-5 space-y-4">
                      <div>
                        <p className="font-medium text-foreground">
                          Baigalikyzy Aigerim
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t("about.author1.role")}
                        </p>
                      </div>

                      <div>
                        <p className="font-medium text-foreground">
                          Rakhman Dina
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t("about.author2.role")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right - Form */}
                <div className="lg:w-1/2">
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {t("about.form.title")}
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {t("about.form.desc")}
                    </p>

                    <div className="mt-6">
                      <ContactForm />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}