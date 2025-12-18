import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PricingSection() {
  return (
    <section className="w-full py-24 bg-blue-900/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-950 -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]" />

      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white mb-4">
            Escolha seu acesso e comece a criar hoje mesmo
          </h2>
          <p className="text-blue-200 text-lg">
            Investimento seguro com retorno potencial rápido.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">

          {/* MENSAL */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-white relative hover:transform hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-blue-400 mb-2">PLANO MENSAL</h3>
            <div className="text-4xl font-bold mb-4">R$ 47 <span className="text-base font-normal text-gray-400">/mês</span></div>
            <p className="text-sm text-gray-300 mb-8 border-b border-white/10 pb-8">
              Perfeito para começar e testar a plataforma.
            </p>
            <ul className="space-y-4 mb-8">
              {['Geração ilimitada', 'Busca de clientes', 'Suporte por e-mail', 'Atualizações mensais'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="bg-blue-500/20 p-1 rounded-full"><Check size={12} className="text-blue-400" /></div>
                  {item}
                </li>
              ))}
            </ul>
            <Button className="w-full bg-white/10 hover:bg-white/20 text-white">ASSINAR MENSAL</Button>
          </div>

          {/* TRIMESTRAL */}
          <div className="bg-blue-900/40 backdrop-blur-md border border-blue-500/30 rounded-2xl p-8 text-white relative scale-105 shadow-2xl z-10">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
              POPULAR
            </div>
            <h3 className="text-xl font-bold text-blue-400 mb-2">TRIMESTRAL</h3>
            <div className="text-4xl font-bold mb-4">R$ 97 <span className="text-base font-normal text-gray-400">/3 meses</span></div>
            <p className="text-sm text-gray-300 mb-8 border-b border-white/10 pb-8">
              Economia inteligente para quem quer escalar.
            </p>
            <ul className="space-y-4 mb-8">
              {['Tudo do plano Mensal', 'Economia de R$ 44', 'Suporte prioritário', 'Templates exclusivos'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white">
                  <div className="bg-blue-500/20 p-1 rounded-full"><Check size={12} className="text-blue-400" /></div>
                  {item}
                </li>
              ))}
            </ul>
            <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold h-12 shadow-lg shadow-blue-500/20">ASSINAR TRIMESTRAL</Button>
          </div>

          {/* VITALÍCIO */}
          <div className="bg-gradient-to-b from-yellow-900/20 to-black backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-8 text-white relative hover:transform hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-bold px-4 py-1 rounded-b-lg shadow-lg shadow-yellow-500/20">
              MELHOR OFERTA
            </div>
            <h3 className="text-xl font-bold text-yellow-500 mb-2 mt-2">VITALÍCIO</h3>
            <div className="text-4xl font-bold mb-4">R$ 197 <span className="text-base font-normal text-gray-400">/único</span></div>
            <p className="text-sm text-gray-300 mb-8 border-b border-white/10 pb-8">
              Um único investimento. Acesso para sempre.
            </p>
            <ul className="space-y-4 mb-8">
              {['Acesso Vitalício', 'Sem mensalidades', 'Suporte VIP Vitalício', 'Todas atualizações futuras'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-200">
                  <div className="bg-yellow-500/20 p-1 rounded-full"><Check size={12} className="text-yellow-500" /></div>
                  {item}
                </li>
              ))}
            </ul>
            <Button className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-bold h-12">GARANTIR VITALÍCIO</Button>
          </div>

        </div>

        <div className="mt-12 text-center text-sm text-gray-400 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 opacity-70">
          <span>🔒 Pagamento 100% seguro</span>
          <span className="hidden md:inline">•</span>
          <span>⚡ Acesso imediato</span>
          <span className="hidden md:inline">•</span>
          <span>↩️ Cancelamento fácil</span>
        </div>
      </div>
    </section>
  )
}
