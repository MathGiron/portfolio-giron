import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matheus Giron — Desenvolvedor front-end",
  description:
    "Desenvolvedor front-end (React, Next.js, TypeScript, Shopify). Formado em Engenharia de Software, na Espanha a partir de janeiro de 2027. Site em português, inglês e espanhol.",
  openGraph: {
    title: "Matheus Giron — Desenvolvedor front-end",
    description: "React, Next.js, TypeScript e Shopify. Na Espanha a partir de janeiro de 2027.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = { themeColor: "#0a0d24" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Geist:wght@300..700&display=swap"
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
