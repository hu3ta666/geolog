import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Briefcase, TrendingUp, MapPin, Clock, CheckCircle2, Building2, Droplets, Radio, Gem, Mountain, Skull, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const specializationsData: Record<string, {
  id: string
  title: string
  icon: typeof Building2
  color: string
  colorBg: string
  description: string
  fullDescription: string
  salary: {
    min: string
    avg: string
    max: string
  }
  tasks: string[]
  skills: string[]
  education: string[]
  employers: string[]
  workConditions: string[]
  careerPath: string[]
  images: { src: string; alt: string }[]
}> = {
  "engineer-geologist": {
    id: "engineer-geologist",
    title: "Инженер-геолог",
    icon: Building2,
    color: "text-blue-400",
    colorBg: "bg-blue-500/20",
    description: "Изучают грунты и горные породы для строительства различных сооружений",
    fullDescription: "Инженер-геолог — это специалист, который изучает геологические условия территорий для проектирования и строительства зданий, дорог, мостов, тоннелей и других сооружений. Работа инженера-геолога начинается задолго до начала строительства и включает комплексные исследования грунтов, подземных вод и геологических процессов, которые могут повлиять на безопасность и долговечность конструкций.",
    salary: {
      min: "60 000 ₽",
      avg: "120 000 ₽",
      max: "180 000+ ₽"
    },
    tasks: [
      "Проведение инженерно-геологических изысканий",
      "Бурение и отбор проб грунта",
      "Лабораторные испытания грунтов",
      "Составление геологических отчётов",
      "Оценка устойчивости склонов",
      "Прогнозирование опасных геологических процессов",
      "Разработка рекомендаций для проектировщиков"
    ],
    skills: [
      "Знание инженерной геологии и грунтоведения",
      "Работа с буровым оборудованием",
      "Лабораторные методы исследований",
      "Работа с AutoCAD и специализированным ПО",
      "Составление технической документации",
      "Знание строительных норм и правил"
    ],
    education: [
      "Направление 21.05.02 — Прикладная геология",
      "Направление 05.03.01 — Геология",
      "Профиль: Инженерная геология и гидрогеология"
    ],
    employers: [
      "Проектные институты (Мосинжпроект, Ленгипротранс, Гипротрансмост)",
      "Строительные компании (ПИК, Эталон, ЛСР, Самолёт)",
      "Изыскательские организации (Мосгоргеотрест, СПб ГБУ Мостотрест, Геоизол)",
      "Государственные органы (Главгосэкспертиза, Росгеология)",
      "Нефтегазовые компании (Газпром, Роснефть, ЛУКОЙЛ, Транснефть)"
    ],
    workConditions: [
      "Полевые работы: 40-60% времени",
      "Работа в различных климатических зонах",
      "Возможны командировки",
      "Сочетание полевой и камеральной работы"
    ],
    careerPath: [
      "Техник-геолог",
      "Инженер-геолог",
      "Ведущий инженер",
      "Главный специалист",
      "Руководитель отдела изысканий"
    ],
    images: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-3XkEkwcqEsqHs1qJkWeQ7Zqjm4M2L4.png", alt: "Инженер-геолог изучает горные породы в полевых условиях" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-uYt40ZpVWYPBhruBYSmC8WCZrmC1al.png", alt: "Геодезические работы на строительной площадке" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pribory-2-iBz6laRiZvJ1NcIZgzwceOTZRbtYWI.png", alt: "Геодезические приборы и оборудование" }
    ]
  },
  "hydrogeologist": {
    id: "hydrogeologist",
    title: "Гидрогеолог",
    icon: Droplets,
    color: "text-cyan-400",
    colorBg: "bg-cyan-500/20",
    description: "Ищут и оценивают запасы подземных вод",
    fullDescription: "Гидрогеолог — специалист по подземным водам. Он изучает их происхождение, распространение, движение, химический состав и взаимодействие с горными породами. Гидрогеологи решают важнейшие задачи водоснабжения городов и предприятий, защиты подземных вод от загрязнения, а также прогнозирования последствий инженерной деятельности на водные ресурсы.",
    salary: {
      min: "55 000 ₽",
      avg: "100 000 ₽",
      max: "150 000+ ₽"
    },
    tasks: [
      "Поиск и разведка подземных вод",
      "Оценка запасов водных ресурсов",
      "Проектирование водозаборных скважин",
      "Мониторинг качества подземных вод",
      "Гидрогеологическое моделирование",
      "Оценка влияния строительства на водные горизонты",
      "Разработка мер по защите подземных вод"
    ],
    skills: [
      "Знание гидрогеологии и гидравлики",
      "Методы опытно-фильтрационных работ",
      "Гидрохимический анализ",
      "Работа со специализированным ПО (MODFLOW, Visual MODFLOW)",
      "Математическое моделирование",
      "Геоинформационные системы"
    ],
    education: [
      "Направление 21.05.02 — Прикладная геология",
      "Направление 05.03.01 — Геология",
      "Профиль: Гидрогеология и инженерная геология"
    ],
    employers: [
      "Водоканалы (Мосвод��канал, Водоканал Санкт-Петербурга, региональные водоканалы)",
      "Экологические компании (ЭкоСтандарт, РусГидро, Экология)",
      "Горнодобывающие предприятия (Норникель, АЛРОСА, Полюс Золото)",
      "Проектные институты (ВНИГРИ, Гидропроект, ВНИИГиМ)",
      "Научно-исследовательские организации (ИВП РАН, ИГЕМ РАН)"
    ],
    workConditions: [
      "Полевые работы: 30-50% времени",
      "Работа с насосным оборудованием",
      "Лабораторные исследования",
      "Камеральная обработка данных"
    ],
    careerPath: [
      "Техник-гидрогеолог",
      "Гидрогеолог",
      "Ведущий гидрогеолог",
      "Главный гидрогеолог",
      "Руководитель направления"
    ],
    images: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-yPqIbjjT4B8WrhLA28pg9ZZdp3pmoI.png", alt: "Гидрогеологи проводят измерения на затопленной территории" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fQLoglckUT26aXHqNKHFJUB6YbLHCL.png", alt: "Полевые исследования на берегу озера с геодезическим оборудованием" }
    ]
  },
  "geophysicist": {
    id: "geophysicist",
    title: "Геофизик",
    icon: Radio,
    color: "text-purple-400",
    colorBg: "bg-purple-500/20",
    description: "Ищут полезные ископаемые с помощью физических методов",
    fullDescription: "Геофизик — это специалист, который изучает физические поля Земли и использует их для поиска полезных ископаемых, изучения строения земной коры и решения инженерных задач. Геофизики применяют сейсмические, гравитационные, магнитные, электрические и радиометрические методы исследований. Особенно востребованы геофизики в нефтегазовой отрасли.",
    salary: {
      min: "70 000 ₽",
      avg: "150 000 ₽",
      max: "250 000+ ₽"
    },
    tasks: [
      "Проведение сейсморазведочных работ",
      "Обработка и интерпретация геофизических данных",
      "Построение геологических моделей",
      "Поиск нефтяных и газовых месторождений",
      "Каротаж скважин",
      "Мониторинг разработки месторождений",
      "Исследование структуры земной коры"
    ],
    skills: [
      "Физика и математика на продвинутом уровне",
      "Методы сейсморазведки",
      "Работа с геофизическим оборудованием",
      "Специализированное ПО (Petrel, Kingdom, SeisSpace)",
      "Программирование (Python, MATLAB)",
      "3D-моделирование"
    ],
    education: [
      "Направление 21.05.03 — Технология геологической разведки",
      "Направление 05.03.01 — Геология",
      "Профиль: Геофизика"
    ],
    employers: [
      "Нефтегазовые компании (Роснефть, Газпром, ЛУКОЙЛ)",
      "Геофизические сервисные компании",
      "Научно-исследовательские институты",
      "Горнодобывающие компании",
      "Международные сервисные компании"
    ],
    workConditions: [
      "Вахтовый метод работы распространён",
      "Работа в отдалённых районах",
      "Высокие требования к здоровью",
      "Возможность работы за рубежом"
    ],
    careerPath: [
      "Техник-геофизик",
      "Инженер-геофизик",
      "Ведущий геофизик",
      "Главный геофизик",
      "Директор геофизического департамента"
    ],
    images: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-TjTuwtmvGXgU55nUVlRyj2yr75RQ7f.png", alt: "Буровая уст��новка на геологоразведочном участке" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-YgcQW5zzGqMKBnLBTgawNiXSBiriWV.png", alt: "Полевое геофизическое оборудование в горах" }
    ]
  },
  "mineralogist": {
    id: "mineralogist",
    title: "Минералог",
    icon: Gem,
    color: "text-emerald-400",
    colorBg: "bg-emerald-500/20",
    description: "Изучают состав, структуру и свойства минералов",
    fullDescription: "Минералог — учёный, специализирующийся на изучении минералов. Он исследует их химический состав, кристаллическую структуру, физические свойства, условия образования и практическое применение. Минералоги работают как в научных учреждениях, так и в промышленности, помогая находить и оценивать месторождения полезных ископаемых.",
    salary: {
      min: "50 000 ₽",
      avg: "90 000 ₽",
      max: "130 000+ ₽"
    },
    tasks: [
      "Определение и описание минералов",
      "Исследование минерального состава руд",
      "Микроскоп��ческий анализ",
      "Рентгеноструктурный анализ",
      "Оценка качества минерального сырья",
      "Изучение генезиса минералов",
      "Составление минералогических коллекций"
    ],
    skills: [
      "Оптическая минералогия",
      "Кристаллография",
      "Работа с микроскопом",
      "Методы химического анализа",
      "Рентгеновские методы",
      "Знание систематики минералов"
    ],
    education: [
      "Направление 05.03.01 — Геология",
      "Профиль: Минералогия",
      "Направление 21.05.02 — Прикладная геология"
    ],
    employers: [
      "Геологические институты РАН (ИГЕМ РАН, ИГМ СО РАН, ИМин УрО РАН)",
      "Университеты и музеи (МГУ, СПбГУ, Минералогический музей им. Ферсмана)",
      "Горнодобывающие компании (АЛРОСА, Норникель, Полиметалл, Полюс)",
      "Геммологические лаборатории (МГЛ, Геммологический центр МГУ)",
      "Аналитические центры (ВИМС, ЦНИГРИ, Механобр)"
    ],
    workConditions: [
      "Преимущественно лабораторная работа",
      "Экспедиции для сбора образцов",
      "Работа с дорогостоящим оборудованием",
      "Возможность научной карьеры"
    ],
    careerPath: [
      "Лаб��рант",
      "Минералог",
      "Старший нау��ный сотрудник",
      "Заведующий лабораторией",
      "Профессор / Доктор наук"
    ],
    images: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LSmlC46wXgdFvW1OAtV0y6oQ1Bq1C3.png", alt: "Музейная коллекция минералов в витрине" },
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-w2ZodA9EzkIw6QOb6cStpMeV8a8XMT.png", alt: "Геологи изучают образцы пород в полевых условиях" }
    ]
  },
  "petrographer": {
    id: "petrographer",
    title: "Петрограф",
    icon: Mountain,
    color: "text-amber-400",
    colorBg: "bg-amber-500/20",
    description: "Исследуют состав, структуру и текстуру горных пород",
    fullDescription: "Петрограф — специалист по горным породам. Он изучает их минеральный и химический состав, структуру, текстуру и происхождение. Петрографы определяют условия образования пород, их возраст и историю геологического развития территорий. Эта информация критически важна для поиска полезных ископаемых и понимания геологической истории Земли.",
    salary: {
      min: "50 000 ₽",
      avg: "95 000 ₽",
      max: "140 000+ ₽"
    },
    tasks: [
      "Макроскопическое описание пород",
      "Микроскопический анализ шлифов",
      "Петрохимические расчёты",
      "Реконструкция условий образования пород",
      "Составление петрографических карт",
      "Изучение метаморфизма",
      "Корреляция геологических разрезов"
    ],
    skills: [
      "Оптическая петрография",
      "Работа с поляризационным микроскопом",
      "Изготовление шлифов",
      "Петрохимия",
      "Геохимические методы",
      "Знание классификации горных пород"
    ],
    education: [
      "Направление 05.03.01 — Геология",
      "Профиль: Петрология",
      "Направление 21.05.02 — Прикладная геология"
    ],
    employers: [
      "Геологические институты (ИГЕМ РАН, ГИН РАН, ИГМ СО РАН)",
      "Университеты (МГУ, СПбГУ, Новосибирский госуниверситет)",
      "Геологоразведочные экспедиции (Росгеология, Полярная МГЭ)",
      "Нефтегазовые компании (Роснефть, Газпромнефть, Татнефть)",
      "Аналитические лаборатории (ВСЕГЕИ, ЦНИГРИ, СНИИГГиМС)"
    ],
    workConditions: [
      "Полевые работы для отбора образцов",
      "Лабораторные исследования",
      "Камеральная обработка",
      "Возможность научной работы"
    ],
    careerPath: [
      "Лаборант-петрограф",
      "Петрограф",
      "Ведущий специалист",
      "Заведующий лабораторией",
      "Научный руководитель"
    ],
    images: [
      { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6NxlFAA5obaVJ8xviggx9BdGqXnOms.png", alt: "Дисциплины геологии" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop", alt: "Образцы горных пород" }
    ]
  },
  "paleontologist": {
    id: "paleontologist",
    title: "Палеонтолог",
    icon: Skull,
    color: "text-rose-400",
    colorBg: "bg-rose-500/20",
    description: "Изучают ископаемые остатки древних организмов",
    fullDescription: "Палеонтолог — учёный, изучающий ископаемые остатки древних растений и животных. Палеонтологи восстанавливают историю жизни на Земле, определяют возраст горных пород по окаменелостям и изучают эволюцию органического мира. Их работа важна не только для науки, но и для практической геологии — биостратиграфические данные используются при поиске нефти и газа.",
    salary: {
      min: "45 000 ₽",
      avg: "80 000 ₽",
      max: "120 000+ ₽"
    },
    tasks: [
      "Сбор и описание ископаемых",
      "Определение возраста пород по фауне и флоре",
      "Реконструкция древних экосистем",
      "Биостратиграфические исследования",
      "Изучение эволюции организмов",
      "Составление палеонтологических коллекций",
      "Корреляция геологических разрезов"
    ],
    skills: [
      "Знание систематики ископаемых организмов",
      "Методы препарирования окаменелостей",
      "Стратиграфия",
      "Микроскопия",
      "Палеоэкология",
      "Работа с научной литературой"
    ],
    education: [
      "Направление 05.03.01 — Геология",
      "Профиль: Палеонтология",
      "Направление 06.03.01 — Биология (палеобиология)"
    ],
    employers: [
      "Палеонтологические институты РАН (ПИН РАН, ГИН РАН)",
      "Естественнонаучные музеи (Дарвиновский музей, Палеонтологический музей)",
      "Университеты (МГУ, СПбГУ, Казанский федеральный университет)",
      "Нефтегазовые компании (Газпром, Роснефть, Сургутнефтегаз — биостратиграфия)",
      "Геологоразведочные организации (ВНИГРИ, ВНИГНИ, СНИИГГиМС)"
    ],
    workConditions: [
      "Экспедиции в летний сезон",
      "Лабораторная работа с образцами",
      "Музейная работа",
      "Возможность научной карьеры"
    ],
    careerPath: [
      "Лаборант",
      "Младший научный сотрудник",
      "Научный сотрудник",
      "Ведущий научный сотрудник",
      "Заведующий лабораторией / Профессор"
    ],
    images: [
      { src: "https://images.unsplash.com/photo-1597424216809-3ba9864aeb18?w=800&h=500&fit=crop", alt: "Ископаемые окаменелости" },
      { src: "https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=800&h=500&fit=crop", alt: "Палеонтологические раскопки" }
    ]
  }
}

export default async function SpecializationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const spec = specializationsData[id]

  if (!spec) {
    notFound()
  }

  const Icon = spec.icon

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card/50 border-b border-border/50">
        <div className="container mx-auto px-4 py-6">
          <Link href="/#specializations">
            <Button variant="ghost" className="text-foreground/70 hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Назад к специализациям
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className={`w-20 h-20 rounded-2xl ${spec.colorBg} ${spec.color} flex items-center justify-center shrink-0`}>
              <Icon className="h-10 w-10" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {spec.title}
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-3xl">
                {spec.fullDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Salary Section */}
      <section className="py-12 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
            <TrendingUp className="h-7 w-7 text-primary" />
            Уровень заработной платы
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card/50 border-border/50 text-center">
              <CardHeader>
                <CardTitle className="text-foreground/60 text-sm uppercase tracking-wide">Начальный уровень</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-3xl md:text-4xl font-bold text-foreground">{spec.salary.min}</span>
                <p className="text-foreground/50 mt-2">в месяц</p>
              </CardContent>
            </Card>
            <Card className="bg-primary/10 border-primary/30 text-center">
              <CardHeader>
                <CardTitle className="text-primary text-sm uppercase tracking-wide">Средний уровень</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-3xl md:text-4xl font-bold text-primary">{spec.salary.avg}</span>
                <p className="text-primary/70 mt-2">в месяц</p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-border/50 text-center">
              <CardHeader>
                <CardTitle className="text-foreground/60 text-sm uppercase tracking-wide">Опытный специалист</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-3xl md:text-4xl font-bold text-foreground">{spec.salary.max}</span>
                <p className="text-foreground/50 mt-2">в месяц</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Images Gallery */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            Профессия в фотографиях
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {spec.images.map((image, index) => (
              <div key={index} className="relative aspect-video rounded-xl overflow-hidden border border-border/50">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-foreground/90 text-sm">
                  {image.alt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Tasks */}
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <Briefcase className="h-6 w-6 text-primary" />
                  Основные задачи
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {spec.tasks.map((task, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground/70">{task}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                  Необходимые навыки
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {spec.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="bg-primary/10 text-primary border-primary/20 py-2 px-3">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Employers */}
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <Building2 className="h-6 w-6 text-primary" />
                  Работодатели
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {spec.employers.map((employer, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-foreground/70">{employer}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Work Conditions & Career Path */}
      <section className="py-12 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Work Conditions */}
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <MapPin className="h-6 w-6 text-primary" />
                  Условия работы
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {spec.workConditions.map((condition, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary/70 shrink-0 mt-0.5" />
                      <span className="text-foreground/70">{condition}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Career Path */}
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  Карьерный путь
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-primary/30" />
                  <ul className="space-y-4">
                    {spec.careerPath.map((step, index) => (
                      <li key={index} className="flex items-center gap-4 relative">
                        <div className={`w-6 h-6 rounded-full ${index === spec.careerPath.length - 1 ? 'bg-primary' : 'bg-primary/30'} flex items-center justify-center z-10`}>
                          <span className="text-xs font-bold text-background">{index + 1}</span>
                        </div>
                        <span className={`${index === spec.careerPath.length - 1 ? 'text-primary font-semibold' : 'text-foreground/70'}`}>
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Готовы стать {spec.title.toLowerCase()}?
          </h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Узнайте больше о вузах, где можно получить образование по этой специальности
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#universities">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <GraduationCap className="mr-2 h-5 w-5" />
                Выбрать вуз
              </Button>
            </Link>
            <Link href="/#admission">
              <Button size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                Требования к поступлению
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
