"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, MessageCircle, Send, Download } from "lucide-react"

export function Contact() {
  const handleEmailClick = () => {
    if (typeof window !== 'undefined') {
      window.location.href = "mailto:matheussnw13@gmail.com"
    }
  }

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

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Vamos Conversar?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ficou interessado em meu trabalho ou quer bater um papo? 
            Fique à vontade para me enviar um e-mail!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">E-mail</p>
                    <p className="text-gray-600 dark:text-gray-300">matheussnw13@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <Phone className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Telefone</p>
                    <p className="text-gray-600 dark:text-gray-300">(41) 99669-8959</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Localização</p>
                    <p className="text-gray-600 dark:text-gray-300">
                      São José dos Pinhais, Paraná - Brasil
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Disponibilidade
              </h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50">
                  Disponível para projetos
                </Badge>
                <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-900/50">
                  Freelance
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50">
                  Remoto
                </Badge>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 dark:bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-white flex items-center">
                  <MessageCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                  Entre em Contato
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300">
                  Estou sempre aberto a novas oportunidades e parcerias interessantes. 
                  Se você tem um projeto em mente ou quer apenas conversar sobre tecnologia, 
                  não hesite em entrar em contato!
                </p>
                
                <div className="space-y-3">
                  <Button 
                    onClick={handleEmailClick}
                    className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    size="lg"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Enviar E-mail
                  </Button>
                  
                  <Button 
                    onClick={handleDownloadCV}
                    variant="outline" 
                    className="w-full border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    size="lg"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Baixar Currículo
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md dark:bg-slate-800/50">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Áreas de Interesse
                </h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50">
                    Desenvolvimento Front-End
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-900/50">
                    UX/UI Design
                  </Badge>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50">
                    React & Svelte
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-900/50">
                    Projetos Inovadores
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 dark:bg-slate-800/50">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Pronto para Começar?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Vamos trabalhar juntos para criar algo incrível! 
                Estou sempre em busca de novos desafios e oportunidades para crescer profissionalmente.
              </p>
              <Button 
                onClick={handleEmailClick}
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Send className="h-4 w-4 mr-2" />
                Vamos Conversar!
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
