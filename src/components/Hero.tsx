"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Calendar, User, Download } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const handleDownloadCV = () => {
    if (typeof window !== 'undefined') {
      const link = document.createElement('a')
      link.href = '/Curriculo Matheus G.pdf'
      link.download = 'Curriculo_Matheus_Giron.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const handleEmailClick = () => {
    if (typeof window !== 'undefined') {
      window.location.href = "mailto:matheussnw13@gmail.com"
    }
  }

  return (
         <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm">
                Desenvolvedor Front-End
              </Badge>
                             <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white">
                 Matheus Gabriel{" "}
                 <span className="text-blue-600 dark:text-blue-400">Giron</span>
               </h1>
               <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                Desenvolvedor Front-End apaixonado por tecnologia, com experiência em React, 
                Svelte e metodologias ágeis. Buscando oportunidades para crescer e contribuir 
                em projetos inovadores.
              </p>
            </div>

                         <div className="flex flex-wrap gap-4">
               <Button 
                 size="lg" 
                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                 onClick={handleDownloadCV}
               >
                 <Download className="h-4 w-4 mr-2" />
                 Baixar CV
               </Button>
               <Button 
                 size="lg" 
                 variant="outline"
                 className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                 onClick={handleEmailClick}
               >
                 <Mail className="h-4 w-4 mr-2" />
                 Entre em Contato
               </Button>
             </div>
          </div>

          <div className="space-y-6">
            {/* Foto do perfil */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <Image
                    src="/1718333533193.jpg"
                    alt="Matheus Gabriel Giron"
                    width={192}
                    height={192}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>

                         <Card className="border-0 shadow-lg bg-white/80 backdrop-blur dark:bg-slate-800/80">
               <CardContent className="p-6">
                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                   Informações Pessoais
                 </h3>
                 <div className="space-y-3">
                   <div className="flex items-center space-x-3">
                     <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                     <span className="text-gray-700 dark:text-gray-300">matheussnw13@gmail.com</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                     <span className="text-gray-700 dark:text-gray-300">(41) 99669-8959</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                     <span className="text-gray-700 dark:text-gray-300">
                       São José dos Pinhais, Paraná
                     </span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                     <span className="text-gray-700 dark:text-gray-300">11/01/2003</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                     <span className="text-gray-700 dark:text-gray-300">Brasileiro, Solteiro</span>
                   </div>
                 </div>
               </CardContent>
             </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-md bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4 text-center">
                  <h4 className="font-semibold">React</h4>
                  <p className="text-sm opacity-90">Experiência</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4 text-center">
                  <h4 className="font-semibold">Svelte</h4>
                  <p className="text-sm opacity-90">Experiência</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 