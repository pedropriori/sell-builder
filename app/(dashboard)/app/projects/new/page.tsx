"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { APP_TYPES, NICHES, COLOR_SCHEMES, FEATURES_OPTIONS } from "@/lib/prompts"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useState } from "react"
import { Loader2 } from "lucide-react"

// Types need to be mirrored because we can't import types easily from server libs in logic sometimes 
// but here we just used constants.

const projectSchema = z.object({
  appName: z.string().min(2, "Name is required"),
  appType: z.string().min(1, "Type is required"),
  targetAudience: z.string().min(2, "Target audience is required"),
  niche: z.string().min(1, "Niche is required"),
  colorScheme: z.string().min(1, "Color scheme is required"),
  selectedFeatures: z.array(z.string()).min(1, "Select at least one feature"),
})

export default function NewProjectPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [generatedPrompts, setGeneratedPrompts] = useState<any[] | null>(null)

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      appName: "",
      appType: "",
      targetAudience: "",
      niche: "",
      colorScheme: "",
      selectedFeatures: [],
    },
  })

  async function onSubmit(values: z.infer<typeof projectSchema>) {
    setLoading(true)
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        body: JSON.stringify(values),
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message || "Error creating project")
        setLoading(false)
        return
      }

      toast.success("Project and Prompts generated!")
      setGeneratedPrompts(data.prompts)
      // Optional: Redirect to details page or show results here
      // router.push(`/app/projects/${data.project.id}`)
    } catch (e) {
      toast.error("Something went wrong")
      setLoading(false)
    }
  }

  if (generatedPrompts) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Generated Prompts</h2>
          <Button onClick={() => router.push("/app")}>Back to Dashboard</Button>
        </div>
        <div className="grid gap-6">
          {generatedPrompts.map((prompt, idx) => (
            <Card key={idx} className="overflow-hidden">
              <CardHeader className="bg-muted/50">
                <CardTitle>{prompt.templateKey}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="bg-slate-950 text-slate-50 p-6 overflow-x-auto font-mono text-sm whitespace-pre-wrap">
                  {prompt.renderedText}
                </div>
              </CardContent>
              <div className="p-4 bg-muted/20 flex justify-end">
                <Button variant="outline" onClick={() => {
                  navigator.clipboard.writeText(prompt.renderedText)
                  toast.success("Copied to clipboard")
                }}>Copy Prompt</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">New Project</h2>
        <p className="text-muted-foreground">Fill in the details to generate your project specs.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              <FormField
                control={form.control}
                name="appName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>App Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. FoodDelivery Pro" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="appType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>App Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {APP_TYPES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="niche"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Niche / Segment</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select niche" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {NICHES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Young adults aged 18-35 looking for..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="colorScheme"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Color Scheme</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select colors" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {COLOR_SCHEMES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="selectedFeatures"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Features</FormLabel>
                      <FormDescription>
                        Select the core features for your app.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {FEATURES_OPTIONS.map((item) => (
                        <FormField
                          key={item}
                          control={form.control}
                          name="selectedFeatures"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, item])
                                        : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item
                                          )
                                        )
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {item}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Prompts
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
