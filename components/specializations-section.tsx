import { Building2, Droplets, Radio, Gem, Mountain, Skull, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export const specializations = [
  {
    id: "engineer-geologist",
    icon: Building2,
    title: "Инженеры-геологи",
    description: "Изучают грунты и горные породы для строительства различных сооружений. Проводят изыскания для обеспечения безопасности зданий и инфраструктуры.",
    color: "bg-blue-500/20 text-blue-400",
    salary: "от 60 000 до 180 000 руб."
  },
  {
    id: "hydrogeologist",
    icon: Droplets,
    title: "Гидрогеологи",
    description: "Ищут и оценивают запасы подземных вод, изучают их движение, химический состав и взаимодействие с окружающими породами.",
    color: "bg-cyan-500/20 text-cyan-400",
    salary: "от 55 000 до 150 000 руб."
  },
  {
    id: "geophysicist",
    icon: Radio,
    title: "Геофизики",
    description: "Ищут полезные ископаемые, особенно нефть и газ, применяя сейсмические, гравитационные, магнитные, электрические и другие методы исследований.",
    color: "bg-purple-500/20 text-purple-400",
    salary: "от 70 000 до 250 000 руб."
  },
  {
    id: "mineralogist",
    icon: Gem,
    title: "Минералоги",
    description: "Изучают состав, структуру и свойства минералов. Определяют происхождение и условия образования минеральных веществ.",
    color: "bg-emerald-500/20 text-emerald-400",
    salary: "от 50 000 до 130 000 руб."
  },
  {
    id: "petrographer",
    icon: Mountain,
    title: "Петрографы",
    description: "Исследуют состав, структуру и текстуру горных пород. Анализируют происхождение и историю формирования геологических образований.",
    color: "bg-amber-500/20 text-amber-400",
    salary: "от 50 000 до 140 000 руб."
  },
  {
    id: "paleontologist",
    icon: Skull,
    title: "Палеонтологи",
    description: "Специалисты по ископаемым остаткам древних организмов. Изучают окаменелости растений и животных для реконструкции эволюции жизни на Земле.",
    color: "bg-rose-500/20 text-rose-400",
    salary: "от 45 000 до 120 000 руб."
  }
]

export function SpecializationsSection() {
  return (
    <section id="specializations" className="py-20 md:py-32 relative bg-card/30">
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            Направления
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Специализации в геологии
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto text-pretty">
            У геологов существует множество специализаций, каждая из которых фокусируется 
            на конкретных аспектах геологических исследований. Нажмите на карточку для подробной информации.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specializations.map((spec, index) => (
            <Link href={`/specializations/${spec.id}`} key={index}>
              <Card 
                className="bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 group h-full cursor-pointer"
              >
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-xl ${spec.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <spec.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl text-foreground flex items-center justify-between">
                    {spec.title}
                    <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-primary" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-foreground/60 leading-relaxed">{spec.description}</p>
                  <div className="pt-2 border-t border-border/30">
                    <span className="text-sm text-foreground/50">Зарплата: </span>
                    <span className="text-sm font-medium text-primary">{spec.salary}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
