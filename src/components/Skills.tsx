"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Palette, Users, Zap, Database, Globe } from "lucide-react"

const technicalSkills = [
  {
    category: "Front-End",
    skills: [
      { name: "HTML", level: 90, color: "orange" },
      { name: "CSS", level: 85, color: "blue" },
      { name: "React", level: 80, color: "cyan" },
      { name: "Svelte", level: 75, color: "red" },
      { name: "JavaScript", level: 85, color: "yellow" }
    ],
    icon: Code
  },
  {
    category: "Design & UX",
    skills: [
      { name: "Adobe XD", level: 70, color: "purple" },
      { name: "Prototipagem", level: 75, color: "pink" },
      { name: "UI/UX", level: 80, color: "indigo" },
      { name: "Design Responsivo", level: 85, color: "green" }
    ],
    icon: Palette
  },
  {
    category: "Metodologias",
    skills: [
      { name: "Metodologias Ágeis", level: 80, color: "blue" },
      { name: "Trabalho em Equipe", level: 90, color: "green" },
      { name: "Comunicação", level: 85, color: "purple" },
      { name: "Resolução de Problemas", level: 85, color: "orange" }
    ],
    icon: Users
  }
]

const softSkills = [
  "Trabalho sob pressão",
  "Alta qualidade de código",
  "Cumprimento de prazos",
  "Colaboração em equipe",
  "Comunicação efetiva",
  "Paciente e dedicado",
  "Foco em resultados",
  "Aprendizado contínuo"
]

export function Skills() {
  return (
         <section id="skills" className="py-20 bg-gray-50 dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
                     <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
             Habilidades & Competências
           </h2>
           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Minhas habilidades técnicas e competências profissionais
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {technicalSkills.map((category, index) => {
            const IconComponent = category.icon
            return (
                             <Card key={index} className="border-0 shadow-lg bg-white dark:bg-slate-800">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <IconComponent className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <CardTitle className="text-lg text-gray-900 dark:text-white">
                      {category.category}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            skill.color === 'orange' ? 'bg-blue-500' : 
                            skill.color === 'blue' ? 'bg-blue-500' : 
                            skill.color === 'cyan' ? 'bg-blue-500' : 
                            skill.color === 'red' ? 'bg-purple-500' : 
                            skill.color === 'yellow' ? 'bg-blue-500' : 
                            skill.color === 'purple' ? 'bg-purple-500' : 
                            skill.color === 'pink' ? 'bg-purple-500' : 
                            skill.color === 'indigo' ? 'bg-purple-500' : 
                            skill.color === 'green' ? 'bg-blue-500' : 'bg-gray-500'
                          }`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
                     <Card className="border-0 shadow-lg bg-white dark:bg-slate-800">
             <CardHeader>
               <div className="flex items-center space-x-2">
                 <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                 <CardTitle className="text-lg text-gray-900 dark:text-white">
                   Soft Skills
                 </CardTitle>
               </div>
             </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

                     <Card className="border-0 shadow-lg bg-white dark:bg-slate-800">
             <CardHeader>
               <div className="flex items-center space-x-2">
                 <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                 <CardTitle className="text-lg text-gray-900 dark:text-white">
                   Ferramentas & Tecnologias
                 </CardTitle>
               </div>
             </CardHeader>
                         <CardContent>
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <h4 className="font-semibold text-gray-900 dark:text-white">Desenvolvimento</h4>
                   <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                     <div>• React & Svelte</div>
                     <div>• HTML, CSS, JavaScript</div>
                     <div>• TypeScript</div>
                     <div>• Git & GitHub</div>
                   </div>
                 </div>
                 <div className="space-y-2">
                   <h4 className="font-semibold text-gray-900 dark:text-white">Design & UX</h4>
                   <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                     <div>• Adobe XD</div>
                     <div>• Prototipagem</div>
                     <div>• Design Responsivo</div>
                     <div>• Metodologias Ágeis</div>
                   </div>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>

                 <div className="mt-12 text-center">
           <Card className="border-0 shadow-md bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 dark:bg-slate-800/50">
             <CardContent className="p-6">
               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                 Diferenciais Profissionais
               </h3>
               <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-300">
                 <div>
                   <strong>Qualidade:</strong> Manutenção de alta qualidade sob pressão
                 </div>
                 <div>
                   <strong>Prazos:</strong> Cumprimento consistente de deadlines
                 </div>
                 <div>
                   <strong>Colaboração:</strong> Trabalho eficaz em equipes multidisciplinares
                 </div>
               </div>
             </CardContent>
           </Card>
         </div>
      </div>
    </section>
  )
} 