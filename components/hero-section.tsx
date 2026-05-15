"use client"

import { ArrowDown, GraduationCap, Briefcase, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-primary/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-8 animate-fade-in">
            <GraduationCap className="h-4 w-4" />
            <span className="text-sm font-medium">Навигатор для абитуриентов</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            Из школы в{" "}
            <span className="text-primary">геологи</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
            Структурированная информация о профессии геолога и инженера-геолога: 
            образовательные траектории, требования к ЕГЭ, обзор вузов и карьерные перспективы
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8" asChild>
              <a href="#about">Узнать о профессии</a>
            </Button>
            <Button size="lg" variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10" asChild>
              <a href="#universities">Выбрать вуз</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50">
              <GraduationCap className="h-8 w-8 text-primary mb-2" />
              <span className="text-2xl font-bold text-foreground">11+</span>
              <span className="text-sm text-foreground/60">Ведущих вузов</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50">
              <Briefcase className="h-8 w-8 text-primary mb-2" />
              <span className="text-2xl font-bold text-foreground">6+</span>
              <span className="text-sm text-foreground/60">Специализаций</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50">
              <MapPin className="h-8 w-8 text-primary mb-2" />
              <span className="text-2xl font-bold text-foreground">12+</span>
              <span className="text-sm text-foreground/60">Дисциплин</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="flex flex-col items-center text-foreground/50 hover:text-primary transition-colors">
            <span className="text-xs mb-2">Листать вниз</span>
            <ArrowDown className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
