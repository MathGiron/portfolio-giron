import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

// Fontes servidas pelo próprio site: sem bloquear a renderização e sem pulo de layout
const bricolage = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wdth-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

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

export const viewport: Viewport = { themeColor: "#0a0d24", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${GeistSans.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
