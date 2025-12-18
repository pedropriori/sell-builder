"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { toast } from "sonner"

export default function ContractsPage() {
  const [clientName, setClientName] = useState("")
  const [amount, setAmount] = useState("")
  const [scope, setScope] = useState("")

  const handlePrint = () => {
    if (!clientName || !amount) {
      toast.error("Fill required fields")
      return
    }
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between no-print">
        <h2 className="text-3xl font-bold tracking-tight">Contracts</h2>
        <Button onClick={handlePrint}>Print / Save PDF</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 no-print">
        <Card>
          <CardHeader>
            <CardTitle>Contract Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Client Name</Label>
              <Input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Company Ltd" />
            </div>
            <div className="space-y-2">
              <Label>Project Value (R$)</Label>
              <Input value={amount} onChange={e => setAmount(e.target.value)} placeholder="10,000.00" />
            </div>
            <div className="space-y-2">
              <Label>Scope Summary</Label>
              <Textarea value={scope} onChange={e => setScope(e.target.value)} placeholder="Development of Web App..." />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="print:shadow-none print:border-none">
        <CardContent className="p-8 md:p-12 font-serif bg-white text-black min-h-[800px]">
          <div className="text-center mb-12">
            <h1 className="text-2xl font-bold uppercase border-b-2 border-black pb-4">Service Contract</h1>
          </div>

          <div className="space-y-6 text-justify leading-relaxed">
            <p>
              <strong>CONTRACTOR:</strong> SellBuilder Agency, established at Digital Avenue, 100.
            </p>
            <p>
              <strong>CLIENT:</strong> <span className="underline decoration-dotted">{clientName || "_______________________"}</span>.
            </p>

            <p>
              <strong>1. OBJECT:</strong> This contract has as its object the development of software solutions as described efficiently in the scope below:
              <br />
              <em>{scope || "(No scope defined)"}</em>
            </p>

            <p>
              <strong>2. PRICE AND PAYMENT:</strong> The CLIENT will pay the CONTRACTOR the total amount of <span className="font-bold">R$ {amount || "0,00"}</span>.
            </p>

            <p>
              <strong>3. TERM:</strong> This contract enters into force on the date of its signature.
            </p>
          </div>

          <div className="mt-24 grid grid-cols-2 gap-12 text-center">
            <div className="border-t border-black pt-2">
              <p>SellBuilder Agency</p>
            </div>
            <div className="border-t border-black pt-2">
              <p>{clientName || "Client"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <style jsx global>{`
                @media print {
                    .no-print { display: none !important; }
                    body { background: white; }
                    .print\\:shadow-none { box-shadow: none; }
                    .print\\:border-none { border: none; }
                    aside { display: none; }
                    header { display: none; }
                }
            `}</style>
    </div>
  )
}
