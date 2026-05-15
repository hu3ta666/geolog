import { GraduationCap, Clock, BookOpen, FileText } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const programs = [
  {
    code: "05.03.01",
    title: "Геология",
    level: "Бакалавриат",
    duration: "4 года",
    form: "Очно",
    profiles: [
      "Инженерная геология и геокриология нефтегазоносных регионов",
      "Геокриология, инженерная геология и гидрогеология"
    ],
    exams: ["Математика", "Русский язык", "Физика / Информатика / География"]
  },
  {
    code: "21.05.02",
    title: "Прикладная геология",
    level: "Специалитет",
    duration: "5 лет (очно) | 6 лет (заочно)",
    form: "Очно / Заочно",
    profiles: [
      "Геофизические методы поиска и разведки месторождений",
      "Геофизические методы исследования скважин",
      "Геология нефти и газа"
    ],
    exams: ["Математика", "Русский язык", "Физика / Информатика / География"]
  }
]

export function AdmissionSection() {
  return (
    <section id="admission" className="py-20 md:py-32 relative">
      {/* Decorative Element */}
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            Поступление
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Как поступить?
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto text-pretty">
            Направления подготовки и требования к вступительным экзаменам
          </p>
        </div>

        {/* Programs Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {programs.map((program, index) => (
            <Card key={index} className="bg-card/50 border-border/50 overflow-hidden">
              <CardHeader className="bg-primary/10 border-b border-border/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge variant="secondary" className="mb-2 bg-primary/20 text-primary border-0">
                      {program.code}
                    </Badge>
                    <CardTitle className="text-2xl text-foreground">{program.title}</CardTitle>
                    <p className="text-primary font-medium mt-1">{program.level}</p>
                  </div>
                  <GraduationCap className="h-10 w-10 text-primary shrink-0" />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {/* Duration & Form */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary/50">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/50">Срок обучения</p>
                      <p className="text-sm font-medium text-foreground">{program.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary/50">
                      <BookOpen className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/50">Форма обучения</p>
                      <p className="text-sm font-medium text-foreground">{program.form}</p>
                    </div>
                  </div>
                </div>

                {/* Profiles */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-foreground/70 mb-3">Профили:</h4>
                  <ul className="space-y-2">
                    {program.profiles.map((profile, i) => (
                      <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        {profile}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exams */}
                <div>
                  <h4 className="text-sm font-medium text-foreground/70 mb-3 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Вступительные экзамены (ЕГЭ):
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {program.exams.map((exam, i) => (
                      <Badge key={i} variant="outline" className="border-border text-foreground/70">
                        {exam}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-card/50 rounded-2xl border border-border/50 p-8">
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
            Советы абитуриентам
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="font-medium text-foreground mb-2">Подготовка к ЕГЭ</h4>
              <p className="text-sm text-foreground/60">
                Сосредоточьтесь на математике и физике — они ключевые для поступления
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="font-medium text-foreground mb-2">Выбор вуза</h4>
              <p className="text-sm text-foreground/60">
                Изучите программы разных вузов и выберите подходящую специализацию
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="font-medium text-foreground mb-2">Практика</h4>
              <p className="text-sm text-foreground/60">
                Участвуйте в олимпиадах и геологических кружках для опыта
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
