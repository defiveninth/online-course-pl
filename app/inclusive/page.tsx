"use client";

import Link from "next/link";
import {
  Eye,
  Ear,
  Hand,
  Brain,
  Accessibility,
  Heart,
  ArrowRight,
  CheckCircle2,
  Monitor,
  Headphones,
  MousePointerClick,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/components/language-provider";

interface LearnerType {
  icon: typeof Eye;
  title: string;
  subtitle: string;
  color: string;
  description: string;
  features: string[];
  stats: string;
}

interface AccessibilityFeature {
  icon: typeof Monitor;
  title: string;
  description: string;
}

export default function InclusivePage() {
  const { locale, t } = useLanguage();

  const learnerTypesLocalized: Record<typeof locale, LearnerType[]> = {
    kz: [
      {
        icon: Eye,
        title: "Визуалды оқушылар",
        subtitle: "Көру арқылы оқу",
        color: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
        description:
          "Ақпаратты көру арқылы жақсы қабылдайтын оқушылар. Суреттер, диаграммалар және 3D модельдер арқылы оқу олар үшін ең тиімді.",
        features: [
          "Интерактивті 3D модельдер мен анимациялар",
          "Түсті кодтау жүйесі - әр бөлік өз түсімен белгіленген",
          "Қадамдық визуалды түсіндірмелер",
          "Үлкейту және айналдыру мүмкіндігі",
          "Анық, контрастты интерфейс дизайны",
        ],
        stats: "Оқушылардың 65%-ы визуалды оқушылар",
      },
      {
        icon: Ear,
        title: "Аудиторлық оқушылар",
        subtitle: "Есту арқылы оқу",
        color: "bg-sky-500/10 text-sky-600 border-sky-200",
        description:
          "Ақпаратты тыңдау арқылы жақсы меңгеретін оқушылар. Аудио түсіндірмелер, дыбыстық эффекттер олар үшін оқуды жеңілдетеді.",
        features: [
          "Қазақ тіліндегі аудио түсіндірмелер",
          "Ойнату, кідірту және дыбыс деңгейін реттеу",
          "Баяу және анық сөйлеу қарқыны",
          "Дыбыстық кері байланыс (дұрыс/қате жауаптар)",
          "Әр модульде толық дыбыстық сүйемелдеу",
        ],
        stats: "Оқушылардың 30%-ы аудиторлық оқушылар",
      },
      {
        icon: Hand,
        title: "Кинестетикалық оқушылар",
        subtitle: "Әрекет арқылы оқу",
        color: "bg-amber-500/10 text-amber-600 border-amber-200",
        description:
          "Белсенді іс-әрекет арқылы оқитын оқушылар. Олар үшін тәжірибелік жұмыстар, drag-and-drop тапсырмалар мен интерактивті зерттеу ең нәтижелі.",
        features: [
          "Drag-and-drop тапсырмалар (бөліктерді сәйкестендіру)",
          "Интерактивті тесттер мен жылдам кері байланыс",
          "Модельдерді өз қолымен айналдыру",
          "Қадам-қадам зерттеу процесі",
          "Практикалық тапсырмалар әр модульде",
        ],
        stats: "Оқушылардың 5%-ы кинестетикалық оқушылар",
      },
    ],
    ru: [
      {
        icon: Eye,
        title: "Визуальные учащиеся",
        subtitle: "Обучение через зрение",
        color: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
        description:
          "Учащиеся, которые лучше воспринимают информацию зрительно. Обучение с помощью картинок, диаграмм и 3D-моделей для них наиболее эффективно.",
        features: [
          "Интерактивные 3D-модели и анимации",
          "Система цветового кодирования — каждая деталь выделена своим цветом",
          "Пошаговые визуальные объяснения",
          "Возможность увеличения и вращения",
          "Четкий, контрастный дизайн интерфейса",
        ],
        stats: "65% учащихся — визуалы",
      },
      {
        icon: Ear,
        title: "Аудиальные учащиеся",
        subtitle: "Обучение через слух",
        color: "bg-sky-500/10 text-sky-600 border-sky-200",
        description:
          "Учащиеся, которые лучше усваивают информацию на слух. Аудиоразъяснения и звуковые эффекты облегчают им обучение.",
        features: [
          "Аудиоразъяснения на казахском языке",
          "Воспроизведение, пауза и регулировка громкости",
          "Медленный и четкий темп речи",
          "Звуковая обратная связь (правильные/неправильные ответы)",
          "Полное звуковое сопровождение в каждом модуле",
        ],
        stats: "30% учащихся — аудиалы",
      },
      {
        icon: Hand,
        title: "Кинестетические учащиеся",
        subtitle: "Обучение через действие",
        color: "bg-amber-500/10 text-amber-600 border-amber-200",
        description:
          "Учащиеся, обучающиеся через активную деятельность. Для них наиболее эффективны практические работы, задания drag-and-drop и интерактивные исследования.",
        features: [
          "Задания Drag-and-drop (сопоставление частей)",
          "Интерактивные тесты и быстрая обратная связь",
          "Самостоятельное вращение моделей",
          "Пошаговый процесс исследования",
          "Практические задания в каждом модуле",
        ],
        stats: "5% учащихся — кинестетики",
      },
    ],
    en: [
      {
        icon: Eye,
        title: "Visual Learners",
        subtitle: "Learning through Sight",
        color: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
        description:
          "Students who absorb information best visually. Learning through images, diagrams, and 3D models is most effective for them.",
        features: [
          "Interactive 3D models and animations",
          "Color coding system — each part is marked with its own color",
          "Step-by-step visual explanations",
          "Zoom and rotation capabilities",
          "Clear, high-contrast interface design",
        ],
        stats: "65% of students are visual learners",
      },
      {
        icon: Ear,
        title: "Auditory Learners",
        subtitle: "Learning through Hearing",
        color: "bg-sky-500/10 text-sky-600 border-sky-200",
        description:
          "Students who process information best through listening. Audio explanations and sound effects make learning easier for them.",
        features: [
          "Audio explanations in Kazakh language",
          "Play, pause, and volume control features",
          "Slow and clear speech rate",
          "Audio feedback (correct/incorrect answers)",
          "Full audio accompaniment in each module",
        ],
        stats: "30% of students are auditory learners",
      },
      {
        icon: Hand,
        title: "Kinesthetic Learners",
        subtitle: "Learning through Action",
        color: "bg-amber-500/10 text-amber-600 border-amber-200",
        description:
          "Students who learn best by doing. Practical works, drag-and-drop tasks, and interactive exploration are most productive for them.",
        features: [
          "Drag-and-drop tasks (matching parts)",
          "Interactive quizzes and instant feedback",
          "Manual rotation of models by students",
          "Step-by-step study process",
          "Practical tasks in each module",
        ],
        stats: "5% of students are kinesthetic learners",
      },
    ],
  };

  const accessibilityFeaturesLocalized: Record<typeof locale, AccessibilityFeature[]> = {
    kz: [
      {
        icon: Monitor,
        title: "Үлкен, оқылатын шрифттер",
        description: "Барлық мәтіндер оңай оқылатын өлшемде, анық контрастпен.",
      },
      {
        icon: Headphones,
        title: "Аудио альтернатива",
        description: "Көру мүмкіндігі шектеулі оқушылар үшін толық аудио қолдау.",
      },
      {
        icon: MousePointerClick,
        title: "Жеңіл навигация",
        description: "Қарапайым, интуитивті интерфейс - артық визуалды жүктеме жоқ.",
      },
      {
        icon: Brain,
        title: "Когнитивті қолдау",
        description: "Ақпарат кішігірім, түсінікті бөліктерге бөлініп берілген.",
      },
    ],
    ru: [
      {
        icon: Monitor,
        title: "Крупные, читаемые шрифты",
        description: "Все тексты легко читаются, имеют оптимальный размер и четкий контраст.",
      },
      {
        icon: Headphones,
        title: "Аудиоальтернатива",
        description: "Полная аудиоподдержка для учащихся с нарушениями зрения.",
      },
      {
        icon: MousePointerClick,
        title: "Простая навигация",
        description: "Простой, интуитивно понятный интерфейс — без лишней визуальной нагрузки.",
      },
      {
        icon: Brain,
        title: "Когнитивная поддержка",
        description: "Информация разбита на небольшие, понятные смысловые блоки.",
      },
    ],
    en: [
      {
        icon: Monitor,
        title: "Large, Readable Fonts",
        description: "All texts are easy to read, with optimal sizing and clear contrast.",
      },
      {
        icon: Headphones,
        title: "Audio Alternative",
        description: "Full audio support for students with visual impairments.",
      },
      {
        icon: MousePointerClick,
        title: "Easy Navigation",
        description: "Simple, intuitive interface with no unnecessary visual load.",
      },
      {
        icon: Brain,
        title: "Cognitive Support",
        description: "Information is divided into small, easily understandable parts.",
      },
    ],
  };

  const learnerTypes = learnerTypesLocalized[locale] || learnerTypesLocalized["kz"];
  const accessibilityFeatures = accessibilityFeaturesLocalized[locale] || accessibilityFeaturesLocalized["kz"];

  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground">
                <Accessibility className="h-4 w-4 text-primary" />
                {t("inc.badge")}
              </div>
              <h1 className="font-display text-balance text-4xl font-bold text-foreground sm:text-5xl">
                {t("inc.title")}
              </h1>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                {t("inc.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* Learner types */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-8">
              {learnerTypes.map((type) => (
                <div
                  key={type.title}
                  className="overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Info */}
                    <div className="flex-1 p-8 lg:p-10">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-xl border ${type.color}`}
                        >
                          <type.icon className="h-7 w-7" />
                        </div>
                        <div>
                          <h2 className="font-display text-xl font-bold text-foreground">
                            {type.title}
                          </h2>
                          <p className="text-sm font-medium text-primary">
                            {type.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="mt-5 leading-relaxed text-muted-foreground">
                        {type.description}
                      </p>
                      <p className="mt-3 text-sm font-semibold text-primary">
                        {type.stats}
                      </p>
                    </div>
                    {/* Features */}
                    <div className="flex-1 border-t border-border bg-muted/30 p-8 lg:border-l lg:border-t-0 lg:p-10">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t("inc.card.features")}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {type.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span className="text-sm leading-relaxed text-foreground">
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accessibility */}
        <section className="bg-card px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                {t("inc.acc.badge")}
              </span>
              <h2 className="font-display mt-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
                {t("inc.acc.title")}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                {t("inc.acc.subtitle")}
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {accessibilityFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-border bg-background p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feat.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 font-bold text-foreground">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Neuroscience basis */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 sm:p-12">
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h2 className="font-display text-balance text-2xl font-bold text-foreground sm:text-3xl">
                  {t("inc.neuro.title")}
                </h2>
                <p className="max-w-2xl leading-relaxed text-muted-foreground">
                  {t("inc.neuro.desc")}
                </p>
                <Button asChild className="gap-2">
                  <Link href="/lab">
                    {t("inc.neuro.btn")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
