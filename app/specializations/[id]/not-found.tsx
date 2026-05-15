import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Search } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-primary/20 flex items-center justify-center">
          <Search className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Специализация не найдена
        </h1>
        <p className="text-foreground/70 mb-8 max-w-md mx-auto">
          К сожалению, запрашиваемая специализация не существует или была перемещена
        </p>
        <Link href="/#specializations">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Вернуться к списку специализаций
          </Button>
        </Link>
      </div>
    </main>
  )
}
