"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Building, Code, Users, Zap } from "lucide-react"

const experiences = [
  {
    company: "Rodoparaná/Timber",
    position: "Desenvolvedor Web",
    period: "08/07/2024 - Atualidade",
    description: "Desenvolvimento de aplicativos React e e-commerces em plataformas low-code, manutenção e otimização de sistemas de busca e ferramentas atualizadas.",
    technologies: ["React", "E-commerce", "Low-code", "Sistemas de Busca"],
    icon: Code,
    color: "blue"
  },
  {
    company: "Selettra Automação e Robótica",
    position: "Programador Front-End e UX/UI",
    period: "01/03/2022 - 01/11/2022",
    description: "Realização de protótipos e interface web, implementação de funcionalidades front-end e colaboração com equipe multidisciplinar.",
    technologies: ["Front-End", "UX/UI", "Prototipagem", "Colaboração"],
    icon: Users,
    color: "purple"
  },
  {
    company: "America Food",
    position: "Programador Front-end",
    period: "05/03/2021 - 08/11/2021",
    description: "Desenvolvimento de interface web, correção de bugs e suporte técnico ao time de design e backend.",
    technologies: ["Front-End", "Debugging", "Suporte Técnico", "Design"],
    icon: Zap,
    color: "green"
  }
]

export function Experience() {
  return (
         <section id="experience" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
                     <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
             Experiência Profissional
           </h2>
           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Minha jornada profissional em desenvolvimento web e tecnologia
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => {
            const IconComponent = exp.icon
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-slate-800">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${
                        exp.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' : 
                        exp.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' : 
                        exp.color === 'green' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <IconComponent className={`h-6 w-6 ${
                          exp.color === 'blue' ? 'text-blue-600 dark:text-blue-400' : 
                          exp.color === 'purple' ? 'text-purple-600 dark:text-purple-400' : 
                          exp.color === 'green' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                        }`} />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-gray-900 dark:text-white">
                          {exp.position}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Building className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-300 font-medium">
                            {exp.company}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="secondary"
                        className={`${
                          exp.color === 'blue' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50' : 
                          exp.color === 'purple' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-900/50' : 
                          exp.color === 'green' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50' : 
                          'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 dark:bg-slate-800/50">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Principais Conquistas
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-300">
                <div>
                  <strong>Colaboração:</strong> Trabalho eficaz em equipes multidisciplinares
                </div>
                <div>
                  <strong>Qualidade:</strong> Manutenção de alta qualidade sob pressão
                </div>
                <div>
                  <strong>Prazos:</strong> Cumprimento consistente de deadlines
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
} 