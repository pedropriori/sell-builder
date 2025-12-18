"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative w-full py-24 md:py-32 lg:py-48 overflow-hidden bg-black text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full opacity-50" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-yellow-600/10 blur-[100px] rounded-full opacity-30" />
      </div>

      <div className="container relative z-10 px-4 md:px-6 mx-auto flex flex-col items-center text-center space-y-8">
        <div className="inline-flex items-center rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-sm font-medium text-yellow-500 backdrop-blur-sm">
          <Sparkles className="mr-2 h-4 w-4" />
          <span className="uppercase tracking-wider text-xs">Revolução SaaS</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 max-w-4xl">
          Crie e venda sistemas completos com IA <br className="hidden md:inline" />
          <span className="text-blue-500">e transforme minutos em lucros.</span>
        </h1>

        <p className="max-w-[800px] text-gray-400 md:text-xl lg:text-2xl leading-relaxed">
          O Sell Builder é o único SaaS que cria, encontra clientes e fecha contratos automaticamente.
          Você só escolhe o tipo de sistema — a IA faz o resto.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4">
          <Link href="/register">
            <Button size="lg" className="h-14 px-8 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 transition-all hover:scale-105">
              COMEÇAR A CRIAÇÃO
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        <p className="text-xs text-gray-500 uppercase tracking-widest pt-4">
          Zero código. Zero esforço. 100% resultados.
        </p>

        {/* Abstract UI representation */}
        <div className="mt-16 relative w-full max-w-5xl mx-auto aspect-video rounded-xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl overflow-hidden hidden md:block group">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-blue-500/30 rounded-lg flex items-center justify-center">
            <Bot className="w-24 h-24 text-blue-500/50 animate-pulse" />
          </div>
          
          {/* Animated lines or blocks could go here */}
          <div className="grid grid-cols-3 gap-4 p-8 opacity-30">
             <div className="h-32 bg-gray-700/50 rounded animate-pulse delay-75"></div>
             <div className="h-32 bg-gray-700/50 rounded animate-pulse delay-150"></div>
             <div className="h-32 bg-gray-700/50 rounded animate-pulse delay-300"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
