"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "Preciso saber programar?",
      answer: "Não. A IA faz tudo por você, desde a estrutura do código até o texto de vendas."
    },
    {
      question: "Como o sistema encontra clientes?",
      answer: "Ele busca automaticamente dados públicos do Google Maps e gera mensagens personalizadas para cada contato encontrado."
    },
    {
      question: "Posso vender para qualquer nicho?",
      answer: "Sim. Escolha o tipo de sistema (ex: Clínica, Academia, Pet Shop) e o Sell Builder adapta todo o processo."
    },
    {
      question: "Posso cancelar quando quiser?",
      answer: "Claro. Planos mensais e trimestrais são sem fidelidade. Você pode cancelar a qualquer momento no painel."
    }
  ]

  return (
    <section className="w-full py-24 bg-gray-50 text-gray-900">
      <div className="container px-4 md:px-6 mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">
          Perguntas Frequentes
        </h2>

        <div className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border rounded-lg bg-white overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between w-full p-4 text-left font-medium text-lg focus:outline-none transition-colors hover:bg-gray-50"
              >
                {faq.question}
                {openIndex === i ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${openIndex === i ? "max-h-96 opacity-100 p-4 pt-0" : "max-h-0 opacity-0 overflow-hidden"
                  }`}
              >
                <div className="text-gray-600">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
