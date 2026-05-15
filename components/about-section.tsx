import { Search, Layers, Building2, Leaf, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const workAspects = [
  {
    icon: Search,
    title: "Поиск месторождений",
    description: "Поиск и разведка месторождений полезных ископаемых"
  },
  {
    icon: Layers,
    title: "Изучение пород",
    description: "Изучение состава и структуры горных пород"
  },
  {
    icon: Building2,
    title: "Строительство",
    description: "Исследование грунтов перед строительством"
  },
  {
    icon: Leaf,
    title: "Ресурсы",
    description: "Оценка природных ресурсов и их рациональное использование"
  },
  {
    icon: AlertTriangle,
    title: "Прогнозирование",
    description: "Прогнозирование природных процессов (оползни, обвалы)"
  }
]

const importance = [
  "Помогает находить природные ресурсы",
  "Обеспечивает безопасное строительство",
  "Способствует развитию промышленности и экономики страны"
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      {/* Decorative Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            О профессии
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Суть профессии геолога
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto text-pretty">
            Геолог — это специалист, который изучает строение Земли, горные породы и полезные ископаемые
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Work Aspects */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Основной смысл работы геолога:
            </h3>
            <div className="grid gap-4">
              {workAspects.map((aspect, index) => (
                <Card key={index} className="bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/20 text-primary shrink-0">
                      <aspect.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{aspect.title}</h4>
                      <p className="text-sm text-foreground/60">{aspect.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column - Importance */}
          <div>
            <div className="rounded-2xl bg-card/50 border border-border/50 p-8 mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Почему работа геолога важна:
              </h3>
              <div className="space-y-4">
                {importance.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevance Card */}
            <div className="rounded-2xl bg-primary/10 border border-primary/30 p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Актуальность профессии
              </h3>
              <p className="text-foreground/80 mb-4 leading-relaxed">
                Россия — мировой лидер по добыче полезных ископаемых. Для освоения новых месторождений 
                и импортозамещения технологий в стране требуются молодые квалифицированные геологи.
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-foreground/70">
                  <span className="text-primary font-medium">1.</span> Кадровый голод в отрасли
                </p>
                <p className="text-foreground/70">
                  <span className="text-primary font-medium">2.</span> Региональный разрыв специалистов
                </p>
                <p className="text-foreground/70">
                  <span className="text-primary font-medium">3.</span> Отсутствие системы навигации для абитуриентов
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
