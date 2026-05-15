import { MapPin, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const universities = [
  {
    name: "МГУ им. Ломоносова",
    fullName: "Московский государственный университет имени М.В. Ломоносова",
    city: "Москва",
    rating: 1,
    features: ["Геологический факультет", "Научные школы мирового уровня"]
  },
  {
    name: "Санкт-Петербургский горный университет",
    fullName: "Санкт-Петербургский горный университет императрицы Екатерины II",
    city: "Санкт-Петербург",
    rating: 2,
    features: ["Старейший технический вуз России", "Практическая направленность"]
  },
  {
    name: "СПбГУ",
    fullName: "Санкт-Петербургский государственный университет",
    city: "Санкт-Петербург",
    rating: 3,
    features: ["Институт наук о Земле", "Международные программы"]
  },
  {
    name: "НИТУ МИСИС",
    fullName: "Национальный исследовательский технологический университет МИСИС",
    city: "Москва",
    rating: 4,
    features: ["Горный институт", "Современное оборудование"]
  },
  {
    name: "ТПУ",
    fullName: "Томский политехнический университет",
    city: "Томск",
    rating: 5,
    features: ["Инженерная школа природных ресурсов", "Сильная практика"]
  },
  {
    name: "РГУ нефти и газа им. И.М. Губкина",
    fullName: "Российский государственный университет нефти и газа имени И.М. Губкина",
    city: "Москва",
    rating: 6,
    features: ["Нефтегазовая геология", "Связь с индустрией"]
  },
  {
    name: "ТГУ",
    fullName: "Томский государственный университет",
    city: "Томск",
    rating: 7,
    features: ["Геолого-географический факультет", "Полевые практики"]
  },
  {
    name: "НГУ",
    fullName: "Новосибирский государственный университет",
    city: "Новосибирск",
    rating: 8,
    features: ["Близость к СО РАН", "Научная работа"]
  },
  {
    name: "КФУ",
    fullName: "Казанский федеральный университет",
    city: "Казань",
    rating: 9,
    features: ["Институт геологии и нефтегазовых технологий", "Региональные исследования"]
  },
  {
    name: "РУДН им. Патриса Лумумбы",
    fullName: "Российский университет дружбы народов",
    city: "Москва",
    rating: 10,
    features: ["Международная среда", "Экологическая геология"]
  },
  {
    name: "ТИУ",
    fullName: "Тюменский индустриальный университет",
    city: "Тюмень",
    rating: 11,
    features: ["Нефтегазовое направление", "Практика на месторождениях"]
  }
]

export function UniversitiesSection() {
  return (
    <section id="universities" className="py-20 md:py-32 relative bg-card/30">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            Образование
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Топ вузов в сфере геологии
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto text-pretty">
            Ведущие российские университеты с геологическими специальностями
          </p>
        </div>

        {/* Universities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni, index) => (
            <Card 
              key={index} 
              className="bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 group overflow-hidden"
            >
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <Badge 
                      variant="secondary" 
                      className="mb-2 bg-primary/20 text-primary border-0 text-xs"
                    >
                      #{uni.rating}
                    </Badge>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                      {uni.name}
                    </h3>
                  </div>
                  <ExternalLink className="h-4 w-4 text-foreground/30 group-hover:text-primary transition-colors shrink-0" />
                </div>

                {/* Full Name */}
                <p className="text-sm text-foreground/60 mb-4 line-clamp-2">
                  {uni.fullName}
                </p>

                {/* City */}
                <div className="flex items-center gap-2 text-sm text-foreground/50 mb-4">
                  <MapPin className="h-4 w-4" />
                  {uni.city}
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {uni.features.map((feature, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-2 py-1 rounded-md bg-secondary/50 text-foreground/70"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-foreground/50 mt-8">
          Рейтинг составлен на основе качества образования, научной базы и трудоустройства выпускников
        </p>
      </div>
    </section>
  )
}
