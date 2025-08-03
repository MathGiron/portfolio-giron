"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react"

export function About() {
  return (
         <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
                     <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
             Sobre Mim
           </h2>
           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Conheça um pouco mais sobre minha trajetória profissional e objetivos
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
                     <Card className="border-0 shadow-lg dark:bg-slate-800">
             <CardHeader>
               <div className="flex items-center space-x-2">
                 <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                 <CardTitle className="text-xl text-gray-900 dark:text-white">
                   Objetivo Profissional
                 </CardTitle>
               </div>
             </CardHeader>
             <CardContent className="space-y-4">
               <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Estudante apaixonado por tecnologia e em busca de oportunidades para expandir 
                seus conhecimentos e habilidades na área. Comprometido em adquirir experiência 
                prática e desenvolver uma visão ampla e perspicaz para sua futura carreira.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Estou em busca de um ambiente dinâmico de crescimento, onde possa contribuir 
                ativamente e aprender com profissionais experientes. Determinado a fazer a 
                diferença e alcançar sucesso como desenvolvedor front-end.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg dark:bg-slate-800">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                <CardTitle className="text-xl text-gray-900 dark:text-white">
                  Resumo Profissional
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Desenvolvedor Front-End com experiência em HTML, CSS, React e Svelte. 
                Habilidade comprovada em trabalhar sob pressão, mantendo alta qualidade 
                e cumprindo prazos.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Forte colaborador em equipes multidisciplinares, valorizando a comunicação 
                e cooperação. Paciente e dedicado, com foco em resolver problemas de forma eficaz.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/30 dark:bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <Lightbulb className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Inovação</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Busco sempre novas soluções e tecnologias para melhorar os projetos
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-900/30 dark:bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Colaboração</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Trabalho bem em equipe e valorizo a comunicação efetiva
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/30 dark:bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Crescimento</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Comprometido com aprendizado contínuo e desenvolvimento profissional
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
} 