import { Mountain, Heart } from "lucide-react"

const navLinks = [
  { href: "#about", label: "О профессии" },
  { href: "#specializations", label: "Специализации" },
  { href: "#admission", label: "Поступление" },
  { href: "#universities", label: "Вузы" },
  { href: "#disciplines", label: "Дисциплины" },
  { href: "#career", label: "Карьера" },
]

const teamMembers = [
  "Барбашина Кристина",
  "Серебренникова Дарья", 
  "Федорова Милана",
  "Хуторненко Максим"
]

export function Footer() {
  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <Mountain className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg text-foreground">Из школы в геологи</span>
            </a>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Навигатор для абитуриентов и студентов, предоставляющий информацию о профессии геолога и инженера-геолога
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Навигация</h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground/60 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Team */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Команда «Супер перцы»</h4>
            <ul className="space-y-1">
              {teamMembers.map((member, index) => (
                <li key={index} className="text-sm text-foreground/60">
                  {member}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/50">
            &copy; {new Date().getFullYear()} Из школы в геологи. Все права защищены.
          </p>
          <p className="text-sm text-foreground/50 flex items-center gap-1">
            Сделано с <Heart className="h-4 w-4 text-primary fill-primary" /> для будущих геологов
          </p>
        </div>
      </div>
    </footer>
  )
}
