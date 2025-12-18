import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full py-12 bg-black text-gray-400 border-t border-gray-900/50">
      <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="flex items-center gap-2">
          <div className="text-xl font-bold text-white tracking-tighter">SellBuilder</div>
        </div>

        <nav className="flex gap-6 text-sm">
          <Link href="#" className="hover:text-white transition-colors">Termos de Uso</Link>
          <Link href="#" className="hover:text-white transition-colors">Política de Privacidade</Link>
          <Link href="#" className="hover:text-white transition-colors">Suporte</Link>
        </nav>

        <div className="text-xs text-gray-600 text-center md:text-right">
          <p>© 2025 Sell Builder. Todos os direitos reservados.</p>
          <p className="mt-1">Criado com 💡 por Inteligência Artificial.</p>
        </div>

      </div>
    </footer>
  )
}
