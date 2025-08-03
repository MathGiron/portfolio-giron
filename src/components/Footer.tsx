"use client"

import { Mail, Phone, MapPin, Heart } from "lucide-react"

export function Footer() {
  return (
         <footer className="bg-gray-900 dark:bg-slate-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Matheus Gabriel Giron</h3>
            <p className="text-gray-300 mb-4">
              Desenvolvedor Front-End apaixonado por tecnologia e inovação. 
              Sempre em busca de novos desafios e oportunidades para crescer profissionalmente.
            </p>
            <div className="flex items-center space-x-2 text-gray-300">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="text-sm">Feito com carinho em Next.js</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">matheussnw13@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-purple-400" />
                <span className="text-gray-300">(41) 99669-8959</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">São José dos Pinhais, PR</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Habilidades</h4>
            <div className="space-y-2">
              <div className="text-gray-300 text-sm">
                • React & Svelte
              </div>
              <div className="text-gray-300 text-sm">
                • HTML, CSS, JavaScript
              </div>
              <div className="text-gray-300 text-sm">
                • UX/UI Design
              </div>
              <div className="text-gray-300 text-sm">
                • Metodologias Ágeis
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Matheus Gabriel Giron. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Desenvolvido com Next.js, TypeScript, Tailwind CSS e shadcn/ui
          </p>
        </div>
      </div>
    </footer>
  )
} 