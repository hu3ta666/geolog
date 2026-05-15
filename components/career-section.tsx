import { Briefcase, TrendingUp, Globe, Building, Factory, FlaskConical } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const careerPaths = [
  {
    icon: Factory,
    title: "Добывающая промышленность",
    description: "Работа в нефтегазовых и горнодобывающих компаниях",
    examples: ["Газпром", "Роснефть", "Норникель", "АЛРОСА"]
  },
  {
    icon: Building,
    title: "Строительная отрасль",
    description: "Инженерно-геологические изыскания для строительства",
    examples: ["Проектные институты", "Строительные компании", "Консалтинг"]
  },
  {
    icon: FlaskConical,
    title: "Научная деятельность",
    description: "Исследования в НИИ и университетах",
    examples: ["РАН", "Университеты", "Геологические институты"]
  },
  {
    icon: Globe,
    title: "Экологический консалтинг",
    description: "Оценка воздействия на окружающую среду",
    examples: ["Экологические организации", "Консалтинговые фирмы"]
  }
]

const salaryInfo = [
  { level: "Начинающий специалист", range: "50 000 - 80 000 руб." },
  { level: "Специалист (3-5 лет)", range: "80 000 - 150 000 руб." },
  { level: "Ведущий специалист", range: "150 000 - 250 000 руб." },
  { level: "Руководитель проекта", range: "250 000+ руб." }
]

export function CareerSection() {
  return (
    <section id="career" className="py-20 md:py-32 relative bg-card/30">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            Будущее
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Карьерные перспективы
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto text-pretty">
            Куда можно устроиться после окончания обучения по направлению «Инженерная геология»
          </p>
        </div>

        {/* Career Paths */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {careerPaths.map((path, index) => (
            <Card 
              key={index} 
              className="bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                    <path.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{path.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70 mb-4">{path.description}</p>
                <div className="flex flex-wrap gap-2">
                  {path.examples.map((example, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Salary & Growth */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Salary Info */}
          <div className="bg-card/50 rounded-2xl border border-border/50 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Уровень зарплат</h3>
            </div>
            <div className="space-y-4">
              {salaryInfo.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/30"
                >
                  <span className="text-foreground/80">{item.level}</span>
                  <span className="font-semibold text-primary">{item.range}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-foreground/50 mt-4">
              * Данные приблизительные и зависят от региона и компании
            </p>
          </div>

          {/* Growth & Benefits */}
          <div className="bg-card/50 rounded-2xl border border-border/50 p-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Преимущества профессии</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-secondary/30">
                <h4 className="font-medium text-foreground mb-1">Высокий спрос</h4>
                <p className="text-sm text-foreground/60">
                  Геологи востребованы в добывающей промышленности и строительстве
                </p>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30">
                <h4 className="font-medium text-foreground mb-1">Экспедиции и путешествия</h4>
                <p className="text-sm text-foreground/60">
                  Возможность работать в разных уголках страны и мира
                </p>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30">
                <h4 className="font-medium text-foreground mb-1">Карьерный рост</h4>
                <p className="text-sm text-foreground/60">
                  Возможность стать руководителем проекта или открыть своё дело
                </p>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30">
                <h4 className="font-medium text-foreground mb-1">Социальные гарантии</h4>
                <p className="text-sm text-foreground/60">
                  Надбавки за работу в сложных условиях, ранняя пенсия
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
