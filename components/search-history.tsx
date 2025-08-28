"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, ExternalLink, Calendar, MessageSquare, Search, ImageIcon, RefreshCw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface HistoryItem {
  id: number
  date: string
  fact: string
  query: string
  gifUrl: string
}

export function SearchHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchHistory = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch("/api/history")
      if (!response.ok) {
        throw new Error(`Failed to fetch history: ${response.status}`)
      }
      const data = await response.json()
      setHistory(data)
    } catch (error) {
      console.error("Error fetching history:", error)
      setError("Error al cargar el historial de búsquedas. Por favor, inténtalo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Cargando historial de búsquedas...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription className="flex items-center justify-between">
            {error}
            <Button variant="outline" size="sm" onClick={fetchHistory}>
              <RefreshCw className="h-3 w-3 mr-1" />
              Reintentar
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Historial de Búsquedas
              </CardTitle>
              <CardDescription>
                {history.length} búsqueda{history.length !== 1 ? "s" : ""} encontrada{history.length !== 1 ? "s" : ""}
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={fetchHistory} disabled={isLoading}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Actualizar
            </Button>
          </div>
        </CardHeader>
      </Card>

      {history.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">Aún no hay búsquedas</p>
            <p className="text-sm text-muted-foreground mt-2">
              ¡Ve a la pestaña "Resultado Actual" para comenzar a explorar!
            </p>
          </CardContent>
        </Card>
      ) : (
        history.map((item) => (
          <Card key={item.id}>
            <CardContent className="pt-6">
              <div className="grid lg:grid-cols-4 gap-4">
                {/* Date */}
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Fecha de Búsqueda</p>
                    <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString("es-ES")}</p>
                    <p className="text-xs text-muted-foreground">{new Date(item.date).toLocaleTimeString("es-ES")}</p>
                  </div>
                </div>

                {/* Cat Fact */}
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium mb-1">Dato Curioso</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.fact}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <Search className="h-3 w-3 text-muted-foreground" />
                    <Badge variant="secondary" className="text-xs">
                      Consulta: "{item.query}"
                    </Badge>
                  </div>
                </div>

                {/* GIF URL */}
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">GIF</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-1 h-8 bg-transparent"
                      onClick={() => window.open(item.gifUrl, "_blank")}
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Ver
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}
