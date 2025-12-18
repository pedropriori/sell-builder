import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="w-full py-24 bg-gradient-to-br from-yellow-600 to-yellow-800 text-white text-center relative overflow-hidden">
      {/* Texture or pattern overlay */}
      <div className="absolute inset-0 bg-black/10" />

      <div className="container relative z-10 px-4 md:px-6 mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 text-white drop-shadow-md">
          Você está a um clique de criar, vender e lucrar.
        </h2>
        <p className="text-xl text-yellow-100 mb-10 max-w-2xl mx-auto">
          Deixe a IA trabalhar enquanto você colhe os resultados.
          Comece hoje e veja a transformação acontecer em dias — não meses.
        </p>

        <Button size="lg" className="h-16 px-12 text-lg font-bold bg-white text-yellow-900 hover:bg-gray-100 hover:text-black shadow-2xl transition-all scale-100 hover:scale-105 rounded-full">
          COMEÇAR AGORA
          <ArrowRight className="ml-2 w-6 h-6" />
        </Button>

        <p className="mt-8 text-sm font-medium text-yellow-200/80">
          Acesso imediato • Suporte humano • Resultados reais
        </p>
      </div>
    </section>
  )
}
