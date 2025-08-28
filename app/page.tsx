"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Cat, History } from "lucide-react"
import { CurrentResult } from "@/components/current-result"
import { SearchHistory } from "@/components/search-history"

export default function Home() {
  const [activeTab, setActiveTab] = useState("current")

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Cat className="h-8 w-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Datos Curiosos de Gatos y GIFs</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Descubre datos curiosos aleatorios de gatos acompañados de GIFs divertidos
            </p>
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="current" className="flex items-center gap-2">
                <Cat className="h-4 w-4" />
                Resultado Actual
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <History className="h-4 w-4" />
                Historial de Búsquedas
              </TabsTrigger>
            </TabsList>

            <TabsContent value="current">
              <CurrentResult />
            </TabsContent>

            <TabsContent value="history">
              <SearchHistory />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
