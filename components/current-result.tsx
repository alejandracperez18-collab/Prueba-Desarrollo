"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, RefreshCw, Sparkles, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Image from "next/image"

interface CatFact {
  fact: string
  length: number
}

interface GifData {
  url: string
  query: string
}

export function CurrentResult() {
  const [catFact, setCatFact] = useState<CatFact | null>(null)
  const [gifData, setGifData] = useState<GifData | null>(null)
  const [isLoadingFact, setIsLoadingFact] = useState(false)
  const [isLoadingGif, setIsLoadingGif] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCatFact = async () => {
    setIsLoadingFact(true)
    setError(null)
    try {
      const response = await fetch("/api/fact")
      if (!response.ok) {
        throw new Error(`Failed to fetch cat fact: ${response.status}`)
      }
      const data = await response.json()
      setCatFact(data)

      // Auto-fetch GIF for the new fact
      await fetchGif(data.fact)
    } catch (error) {
      console.error("Error fetching cat fact:", error)
      setError("Error al obtener el dato curioso. Por favor, inténtalo de nuevo.")
    } finally {
      setIsLoadingFact(false)
    }
  }

  const fetchGif = async (factText?: string) => {
    setIsLoadingGif(true)
    setError(null)
    try {
      const textToUse = factText || catFact?.fact || ""
      const words = textToUse.split(" ").slice(0, 3).join(" ")
      const response = await fetch(`/api/gif?query=${encodeURIComponent(words)}`)
      if (!response.ok) {
        throw new Error(`Failed to fetch GIF: ${response.status}`)
      }
      const data = await response.json()
      setGifData(data)

      if (catFact && data.url) {
        await saveToHistory(catFact, words, data.url)
      }
    } catch (error) {
      console.error("Error fetching GIF:", error)
      setError("Error al obtener el GIF. Por favor, inténtalo de nuevo.")
    } finally {
      setIsLoadingGif(false)
    }
  }

  const saveToHistory = async (fact: CatFact, query: string, gifUrl: string) => {
    try {
      await fetch("/api/history", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          searchDate: new Date().toISOString(),
          catFact: fact.fact,
          searchQuery: query,
          gifUrl: gifUrl,
        }),
      })
    } catch (error) {
      console.error("Error saving to history:", error)
    }
  }

  const refreshGifOnly = () => {
    if (catFact) {
      fetchGif()
    }
  }

  useEffect(() => {
    fetchCatFact()
  }, [])

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* GIF Section */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              GIF Relacionado
            </CardTitle>
            <CardDescription>{gifData?.query && `Búsqueda: "${gifData.query}"`}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center mb-4">
              {isLoadingGif ? (
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Cargando GIF...</p>
                </div>
              ) : gifData?.url ? (
                <Image
                  src={gifData.url || "/placeholder.svg"}
                  alt="GIF de gato"
                  width={400}
                  height={400}
                  className="rounded-lg object-cover w-full h-full"
                  unoptimized
                />
              ) : (
                <div className="text-muted-foreground text-center">
                  <Sparkles className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Aún no se ha cargado ningún GIF</p>
                  <p className="text-sm mt-1">Obtén un dato curioso para ver un GIF relacionado</p>
                </div>
              )}
            </div>
            <Button
              onClick={refreshGifOnly}
              disabled={isLoadingGif || !catFact}
              className="w-full bg-transparent"
              variant="outline"
            >
              {isLoadingGif ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Actualizar Solo GIF
            </Button>
          </CardContent>
        </Card>

        {/* Cat Fact Section */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">Dato Curioso de Gatos</CardTitle>
            <CardDescription>Datos interesantes aleatorios sobre gatos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="min-h-[200px] flex items-center justify-center mb-4">
              {isLoadingFact ? (
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Cargando dato curioso...</p>
                </div>
              ) : catFact ? (
                <p className="text-lg leading-relaxed text-center text-balance">{catFact.fact}</p>
              ) : (
                <p className="text-muted-foreground text-center">Aún no se ha cargado ningún dato</p>
              )}
            </div>
            <Button onClick={fetchCatFact} disabled={isLoadingFact} className="w-full">
              {isLoadingFact ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Obtener Nuevo Dato y GIF
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
