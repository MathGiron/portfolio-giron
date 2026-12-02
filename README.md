# Portfólio — Matheus Giron

Site pessoal em português, inglês e espanhol. Next.js 16, TypeScript, Tailwind CSS v4 e Framer Motion.

## Rodar
```bash
pnpm install
pnpm dev
```

## Idiomas
- O idioma é escolhido nesta ordem: `?lang=` na URL, escolha salva do visitante, idioma do navegador, português.
- Links diretos: `/?lang=en` e `/?lang=es`.
- O seletor fixo no canto superior direito troca na hora e atualiza a URL.

## Editar conteúdo
Tudo fica em `src/data/profile.ts`: dados fixos em `profile` e os textos em `content.pt`, `content.en` e `content.es`. Ao mudar um texto, mude nos três.

- Currículo: `public/Matheus_Giron_CV.pdf` (usado nos três idiomas; troque os caminhos em `profile.cv` para ter um por idioma).
- Foto: `public/matheus-giron.jpg`.
- LinkedIn e GitHub: preencha `profile.linkedin` e `profile.github` para os botões aparecerem.

## Estrutura
- `src/components/Hero.tsx` — nome com a lente de vidro que segue o cursor
- `src/components/Projects.tsx` — projeto em destaque com mostrador de potência
- `src/components/Experience.tsx` — timeline que se preenche com o scroll
- `src/components/Dock.tsx` — navegação flutuante com a seção atual
- `src/components/i18n.tsx` e `LangSwitch.tsx` — idiomas
- `src/components/Aurora.tsx` — fundo de luz que o vidro refrata
