import { Lightbulb, Bot, MapPin, FileText } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: Lightbulb,
      title: "1. Descreva",
      description: "Descreva o sistema que deseja vender em poucas palavras.",
      color: "text-yellow-600",
      bg: "bg-yellow-100"
    },
    {
      icon: Bot,
      title: "2. Geração IA",
      description: "A IA gera o projeto completo, com prompts e funcionalidades.",
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      icon: MapPin,
      title: "3. Busca de Leads",
      description: "O Sell Builder busca clientes potenciais usando dados públicos.",
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      icon: FileText,
      title: "4. Contrato",
      description: "Mensagens e contratos prontos são gerados — você só envia.",
      color: "text-green-600",
      bg: "bg-green-100"
    }
  ]

  return (
    <section className="w-full py-24 bg-white text-gray-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-black">
            Da ideia ao lucro em 4 passos simples
          </h2>
          <p className="text-gray-500 md:text-lg">
            Eliminamos a complexidade técnica para você focar no resultado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className={`w-20 h-20 rounded-2xl ${step.bg} flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300`}>
                <step.icon className={`h-10 w-10 ${step.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute translate-x-32 translate-y-10 w-16 border-t-2 border-dashed border-gray-200" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex h-12 items-center justify-center rounded-md bg-gray-900 px-8 text-sm font-medium text-gray-50 shadow transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50">
            Experimente agora — sem precisar programar
          </button>
        </div>
      </div>
    </section>
  )
}
