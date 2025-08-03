"use client"

import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, User } from "lucide-react"
import Image from "next/image"
import { ThemeToggle } from "@/components/ThemeToggle"

export function Header() {
  const scrollToSection = (sectionId: string) => {
    if (typeof window !== 'undefined') {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary">
                <Image
                  src="/1718333533193.jpg"
                  alt="Matheus Giron"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <h1 className="text-xl font-bold text-primary">Matheus Giron</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
            >
              Sobre
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("experience")}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
            >
              Experiência
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("education")}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
            >
              Formação
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("skills")}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
            >
              Habilidades
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
            >
              Contato
            </Button>
          </nav>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button size="sm" variant="outline" className="hidden sm:flex border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">
              <Mail className="h-4 w-4 mr-2" />
              matheussnw13@gmail.com
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
} 