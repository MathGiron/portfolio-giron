"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, BookOpen, Award, Calendar } from "lucide-react"

const education = [
  {
    degree: "Bacharelado em Engenharia de Software",
    institution: "Ensino Superior",
    period: "8º Período",
    status: "Em andamento",
    description: "Formação em desenvolvimento de software com foco em metodologias ágeis e práticas modernas de programação.",
    icon: GraduationCap,
    color: "blue"
  },
  {
    degree: "Ensino Médio",
    institution: "Completo",
    period: "Concluído",
    status: "Completo",
    description: "Formação básica completa com foco em preparação para o ensino superior.",
    icon: BookOpen,
    color: "green"
  }
]

const certifications = [
  {
    title: "Next.js",
    institution: "Udemy",
    hours: "22 horas",
    year: "2024",
    icon: Award,
    color: "yellow"
  },
  {
    title: "Adobe XD",
    institution: "Udemy",
    hours: "40 horas",
    year: "2023",
    icon: Award,
    color: "purple"
  },
  {
    title: "HTML & CSS",
    institution: "Alura",
    hours: "20 horas",
    year: "2022",
    icon: Award,
    color: "blue"
  }
]

export function Education() {
  return (
         <section id="education" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
                     <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
             Formação Acadêmica
           </h2>
           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Minha jornada educacional e certificações profissionais
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-2" />
              Educação Formal
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => {
                const IconComponent = edu.icon
                return (
                  <Card key={index} className="border-0 shadow-lg dark:bg-slate-800">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            edu.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' : 
                            edu.color === 'green' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-800'
                          }`}>
                            <IconComponent className={`h-5 w-5 ${
                              edu.color === 'blue' ? 'text-blue-600 dark:text-blue-400' : 
                              edu.color === 'green' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                            }`} />
                          </div>
                          <div>
                            <CardTitle className="text-lg text-gray-900 dark:text-white">
                              {edu.degree}
                            </CardTitle>
                            <p className="text-gray-600 dark:text-gray-300">{edu.institution}</p>
                          </div>
                        </div>
                        <Badge 
                          variant={edu.status === "Completo" ? "default" : "secondary"}
                          className={edu.status === "Completo" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"}
                        >
                          {edu.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center space-x-2 mb-3">
                        <Calendar className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{edu.period}</span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {edu.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <Award className="h-6 w-6 text-purple-600 dark:text-purple-400 mr-2" />
              Certificações
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => {
                const IconComponent = cert.icon
                return (
                                     <Card key={index} className="border-0 shadow-md dark:bg-slate-800">
                     <CardContent className="p-4">
                       <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            cert.color === 'yellow' ? 'bg-blue-100 dark:bg-blue-900/30' : 
                            cert.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' : 
                            cert.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-800'
                          }`}>
                            <IconComponent className={`h-5 w-5 ${
                              cert.color === 'yellow' ? 'text-blue-600 dark:text-blue-400' : 
                              cert.color === 'purple' ? 'text-purple-600 dark:text-purple-400' : 
                              cert.color === 'blue' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                            }`} />
                          </div>
                           <div>
                             <h4 className="font-semibold text-gray-900 dark:text-white">{cert.title}</h4>
                             <p className="text-sm text-gray-600 dark:text-gray-300">{cert.institution}</p>
                           </div>
                         </div>
                         <div className="text-right">
                           <p className="text-sm text-gray-600 dark:text-gray-300">{cert.hours}</p>
                           <p className="text-sm text-gray-500 dark:text-gray-400">{cert.year}</p>
                         </div>
                       </div>
                     </CardContent>
                   </Card>
                )
              })}
            </div>
          </div>
        </div>

                 <div className="text-center">
           <Card className="border-0 shadow-md bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 dark:bg-slate-800/50">
             <CardContent className="p-6">
               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                 Foco em Desenvolvimento Contínuo
               </h3>
               <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-300">
                 <div>
                   <strong>Atualização:</strong> Sempre buscando novas tecnologias
                 </div>
                 <div>
                   <strong>Prática:</strong> Aplicação de conhecimentos em projetos reais
                 </div>
                 <div>
                   <strong>Networking:</strong> Participação em comunidades de desenvolvedores
                 </div>
               </div>
             </CardContent>
           </Card>
         </div>
      </div>
    </section>
  )
} 