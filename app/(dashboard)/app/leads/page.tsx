"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Loader2, Search, Smartphone, Globe, MessageCircle, MapPin, Target, Zap } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const SEGMENTS = [
  { value: "RESTAURANT", label: "Restaurantes" },
  { value: "BURGER", label: "Hamburguerias" },
  { value: "PIZZA", label: "Pizzarias" },
  { value: "COFFEE", label: "Cafés e Padarias" },
  { value: "ACAI", label: "Açaí e Sorvetes" },
  { value: "CLINIC", label: "Clínicas e Médicos" },
  { value: "DENTIST", label: "Dentistas" },
  { value: "GYM", label: "Academias" },
  { value: "BEAUTY", label: "Salões de Beleza" },
  { value: "BARBERSHOP", label: "Barbearias" },
  { value: "PETSHOP", label: "Pet Shops" },
  { value: "LAW", label: "Advocacia" },
  { value: "REAL_ESTATE", label: "Imobiliárias" },
  { value: "CONSTRUCTION", label: "Construção e Arquitetura" },
  { value: "TECH", label: "Tecnologia" },
  { value: "OTHER", label: "Outros" }
];

const INTENTS = [
  { value: "SELL_WEBSITE", label: "Vender Site / LP" },
  { value: "SELL_SYSTEM", label: "Vender Sistema / App" },
  { value: "SELL_MAINTENANCE", label: "Vender Manutenção" },
  { value: "PARTNERSHIP", label: "Parceria" },
];

export default function LeadsPageV2() {
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<any[]>([])

  // Form Inputs
  const [city, setCity] = useState("Maringá")
  const [state, setState] = useState("PR")
  const [segment, setSegment] = useState("RESTAURANT")
  const [radius, setRadius] = useState("5")
  const [intent, setIntent] = useState("SELL_WEBSITE")

  // Approach Modal State
  const [selectedLead, setSelectedLead] = useState<any>(null)
  const [modalOpen, setModalOpen] = useState(false)

  async function handleSearch() {
    if (!city) return toast.error("Digite a cidade")

    setLoading(true)
    setLeads([])
    try {
      const res = await fetch("/api/leads/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: {
            city,
            state,
            radiusKm: parseInt(radius)
          },
          segment,
          salesIntent: intent,
          limit: 20
        })
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.message || "Erro na busca")
      } else {
        setLeads(data.leads)
        toast.success(`${data.leads.length} oportunidades encontradas!`)
      }
    } catch (e) {
      toast.error("Falha na conexão")
    } finally {
      setLoading(false)
    }
  }

  function openApproach(lead: any) {
    setSelectedLead(lead);
    setModalOpen(true);
  }

  function copyApproach() {
    if (!selectedLead) return;
    const msg = selectedLead.prospectInfo.approachTemplate;
    navigator.clipboard.writeText(msg);
    toast.success("Mensagem copiada!");

    if (selectedLead.prospectInfo.contacts.whatsapp) {
      const phone = selectedLead.phone.replace(/\D/g, "");
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Smart Prospecting</h2>
        <p className="text-muted-foreground">Motor de busca inteligente com filtros de intenção e análise de dados abertos.</p>
      </div>

      {/* SEARCH FORM */}
      <Card className="border-l-4 border-l-blue-600 bg-card/50 backdrop-blur">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            <CardTitle>Configuração da Busca</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Location */}
            <div className="md:col-span-4 space-y-2">
              <Label>Cidade</Label>
              <div className="flex gap-2">
                <Input value={city} onChange={e => setCity(e.target.value)} placeholder="Ex: São Paulo" />
                <Select value={state} onValueChange={setState}>
                  <SelectTrigger className="w-[80px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["SP", "PR", "RJ", "MG", "SC", "RS", "BA", "DF", "GO"].map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Segment - Grid Layout */}
            <div className="md:col-span-12 space-y-3">
              <Label>Tipo de Estabelecimento</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {SEGMENTS.map(s => (
                  <div
                    key={s.value}
                    onClick={() => setSegment(s.value)}
                    className={`
                      cursor-pointer rounded-md border px-3 py-2 text-sm font-medium text-center transition-all
                      ${segment === s.value
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-background hover:bg-muted text-muted-foreground border-input"
                      }
                    `}
                  >
                    {s.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Radius */}
            <div className="md:col-span-2 space-y-2">
              <Label>Raio</Label>
              <Select value={radius} onValueChange={setRadius}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 km</SelectItem>
                  <SelectItem value="5">5 km</SelectItem>
                  <SelectItem value="10">10 km</SelectItem>
                  <SelectItem value="20">20 km</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Intent */}
            <div className="md:col-span-3 space-y-2">
              <Label>Objetivo</Label>
              <Select value={intent} onValueChange={setIntent}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {INTENTS.map(i => <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button className="w-full md:w-auto min-w-[200px]" onClick={handleSearch} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
            Buscar Oportunidades
          </Button>
        </CardContent>
      </Card>

      {/* RESULTS */}
      {leads.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {leads.map((lead) => (
            <Card key={lead.id} className="group hover:shadow-xl transition-all border-t-4 border-t-transparent hover:border-t-primary duration-300">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="space-y-1 w-[80%]">
                  <CardTitle className="text-base font-bold line-clamp-1" title={lead.name}>{lead.name}</CardTitle>
                  <div className="flex flex-wrap gap-1">
                    {lead.tags.map((tag: string) => (
                      <Badge key={tag} variant={tag === "HOT LEAD" ? "default" : "secondary"} className="text-[10px] px-1 h-5">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className={`text-xl font-black ${lead.score > 75 ? 'text-green-600' : lead.score > 50 ? 'text-yellow-600' : 'text-gray-400'}`}>
                    {lead.score}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="text-xs text-muted-foreground space-y-1">
                  <div className="flex items-start gap-1">
                    <MapPin className="w-3 h-3 mt-0.5 shrink-0" />
                    <span className="line-clamp-2">{lead.address}</span>
                  </div>

                  {/* Rating Display */}
                  {(lead.prospectInfo.reputation?.rating > 0) && (
                    <div className="flex items-center gap-1 text-xs mt-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-bold">{lead.prospectInfo.reputation.rating}</span>
                      <span className="text-gray-400">({lead.prospectInfo.reputation.reviewCount} avaliações)</span>
                    </div>
                  )}

                  {/* Maps Link */}
                  {lead.prospectInfo.contacts.googleMapsUrl && (
                    <a
                      href={lead.prospectInfo.contacts.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-[10px] text-blue-600 hover:underline mt-1"
                    >
                      <Globe className="w-3 h-3" />
                      Ver no Google Maps
                    </a>
                  )}
                </div>

                <div className="bg-muted/40 p-3 rounded-md space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Smartphone className={`w-4 h-4 ${lead.prospectInfo.contacts.whatsapp ? 'text-green-500' : 'text-muted-foreground'}`} />
                    <span className={lead.phone ? "font-medium" : "text-muted-foreground italic text-xs"}>
                      {lead.phone || "Sem telefone"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className={`w-4 h-4 ${lead.prospectInfo.digitalPresence.hasWebsite ? 'text-blue-500' : 'text-muted-foreground'}`} />
                    <span className="truncate max-w-[150px] text-xs">
                      {lead.website ? (
                        <a href={lead.website} target="_blank" className="hover:underline text-blue-600">{lead.website}</a>
                      ) : "Sem site"}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-muted-foreground mb-2">
                    <span>Estratégia Recomendada</span>
                  </div>
                  <div className="text-xs font-medium mb-3 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-yellow-500" />
                    {lead.prospectInfo.recommendedApproach}
                  </div>
                  <Button variant="outline" className="w-full gap-2 text-xs h-8" onClick={() => openApproach(lead)}>
                    <MessageCircle className="w-3 h-3" />
                    Gerar Abordagem
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* APPROACH MODAL */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Abordagem Personalizada</DialogTitle>
            <CardDescription>Para: {selectedLead?.name}</CardDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Template Gerado ({intent})</Label>
              <div className="p-4 bg-muted rounded-md text-sm italic relative">
                "{selectedLead?.prospectInfo?.approachTemplate}"
              </div>
            </div>
            <Button onClick={copyApproach} className="w-full">
              Copiar e Abrir WhatsApp
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
