export function WhyItExists() {
  return (
    <section className="w-full py-24 bg-neutral-900 text-white border-t border-white/10">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight">
              A verdade é simples: <br />
              <span className="text-yellow-500">o tempo não é o seu inimigo.</span> <br />
              É o seu ativo.
            </h2>
            <div className="space-y-6 text-lg text-gray-300">
              <p>
                Enquanto a maioria ainda tenta aprender a programar ou buscar clientes manualmente,
                os criadores inteligentes estão usando IA para automatizar lucro.
              </p>
              <p className="border-l-4 border-blue-500 pl-6 italic text-white/90">
                O Sell Builder nasceu para isso —
                para transformar sua curiosidade em renda,
                suas ideias em sistemas,
                e seu tempo em liberdade.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-black border border-white/5 p-8 flex items-center justify-center">
            {/* Visual Abstract Representation of Time/Asset */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20"></div>
            <div className="relative text-center">
              <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent">
                TIME
              </div>
              <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-500 to-transparent -mt-12 ml-12">
                $$$
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
