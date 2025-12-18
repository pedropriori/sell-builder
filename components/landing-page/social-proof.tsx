import { Star } from "lucide-react"

export function SocialProof() {
  const testimonials = [
    {
      quote: "Eu nunca imaginei criar sistemas. Em 10 dias, fechei 2 contratos e recuperei o investimento 5x.",
      author: "Amanda R.",
      role: "Empreendedora"
    },
    {
      quote: "Tudo automático. Só precisei clicar. A IA criou, encontrou o cliente e eu fechei.",
      author: "Lucas P.",
      role: "Freelancer"
    },
    {
      quote: "O Sell Builder virou minha fonte principal de renda — sem precisar vender nada manualmente.",
      author: "Júlia C.",
      role: "Agência Digital"
    }
  ]

  const metrics = [
    { value: "3.200+", label: "Criadores ativos" },
    { value: "R$ 1,8M", label: "Gerado por usuários" },
    { value: "8", label: "Países usando" }
  ]

  return (
    <section className="w-full py-24 bg-white text-black">
      <div className="container px-4 md:px-6 mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-center mb-16">
          Resultados que falam por si
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-4 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 mb-6 italic">"{t.quote}"</p>
              <div>
                <strong className="block text-gray-900">{t.author}</strong>
                <span className="text-sm text-gray-500">{t.role}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-100 pt-16">
          {metrics.map((m, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-blue-600 mb-2">{m.value}</div>
              <div className="text-gray-500 font-medium uppercase tracking-wide">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
