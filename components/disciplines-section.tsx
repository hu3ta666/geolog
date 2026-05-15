import { 
  CloudRain, 
  Satellite, 
  Map, 
  Layers, 
  Gem, 
  Mountain, 
  Snowflake, 
  GitBranch, 
  Droplets, 
  ThermometerSnowflake,
  Compass,
  Shovel
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const disciplines = [
  {
    icon: CloudRain,
    name: "Гидрология и климатология",
    description: "Изучение водных ресурсов и климатических условий"
  },
  {
    icon: Satellite,
    name: "Дистанционное зондирование Земли",
    description: "Исследование Земли с помощью спутников и аэросъёмки"
  },
  {
    icon: Map,
    name: "Геокриологическое картографирование",
    description: "Составление карт мёрзлых грунтов и вечной мерзлоты"
  },
  {
    icon: Layers,
    name: "Общая геология",
    description: "Основы строения и развития Земли"
  },
  {
    icon: Gem,
    name: "Минералогия",
    description: "Изучение минералов, их состава и свойств"
  },
  {
    icon: Mountain,
    name: "Петрология",
    description: "Исследование горных пород и их происхождения"
  },
  {
    icon: Snowflake,
    name: "Криобиосфера",
    description: "Изучение жизни в условиях вечной мерзлоты"
  },
  {
    icon: GitBranch,
    name: "Структурная геология",
    description: "Анализ деформаций и структур горных пород"
  },
  {
    icon: Droplets,
    name: "Гидрогеология",
    description: "Изучение подземных вод и водоносных горизонтов"
  },
  {
    icon: ThermometerSnowflake,
    name: "Мерзлотоведение",
    description: "Исследование многолетнемёрзлых пород"
  },
  {
    icon: Compass,
    name: "Геотектоника и геодинамика",
    description: "Изучение движения литосферных плит и тектонических процессов"
  },
  {
    icon: Shovel,
    name: "Грунтоведение",
    description: "Исследование состава и свойств грунтов"
  }
]

export function DisciplinesSection() {
  return (
    <section id="disciplines" className="py-20 md:py-32 relative">
      {/* Decorative Element */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            Учебный план
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Дисциплины, изучающиеся в геологии
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto text-pretty">
            Основные предметы, которые вы освоите во время обучения
          </p>
        </div>

        {/* Disciplines Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {disciplines.map((discipline, index) => (
            <Card 
              key={index} 
              className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group"
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-primary/20 text-primary group-hover:scale-110 transition-transform shrink-0">
                    <discipline.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                      {discipline.name}
                    </h3>
                    <p className="text-xs text-foreground/50 leading-relaxed">
                      {discipline.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Methods Section */}
        <div className="mt-16 bg-card/50 rounded-2xl border border-border/50 p-8">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
            Методы геологических исследований
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-secondary/30">
              <h4 className="font-medium text-foreground mb-2">Картирование местности</h4>
              <p className="text-sm text-foreground/60">
                Создание геологических карт, отображающих структуры и процессы на поверхности Земли
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30">
              <h4 className="font-medium text-foreground mb-2">Сейсмические исследования</h4>
              <p className="text-sm text-foreground/60">
                Использование сейсмических волн для изучения подземных структур
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30">
              <h4 className="font-medium text-foreground mb-2">Геофизические методы</h4>
              <p className="text-sm text-foreground/60">
                Магнитные, гравиметрические и электрические методы исследования земной коры
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30">
              <h4 className="font-medium text-foreground mb-2">Геохимический анализ</h4>
              <p className="text-sm text-foreground/60">
                Изучение химического состава горных пород и минералов
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30">
              <h4 className="font-medium text-foreground mb-2">Бурение скважин</h4>
              <p className="text-sm text-foreground/60">
                Пробуривание глубоких скважин для получения образцов из недр Земли
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30">
              <h4 className="font-medium text-foreground mb-2">Лабораторный анализ</h4>
              <p className="text-sm text-foreground/60">
                Исследование образцов пород и минералов в лабораторных условиях
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
