"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { content, LANGS, type Lang } from "@/data/profile";

const KEY = "giron-lang";
const isLang = (v: unknown): v is Lang => LANGS.some((l) => l.code === v);

/** Ordem: ?lang= na URL, escolha salva, idioma do navegador, português. */
function detect(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (isLang(q)) return q;
  } catch {}
  try {
    const saved = localStorage.getItem(KEY);
    if (isLang(saved)) return saved;
  } catch {}
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = l.slice(0, 2).toLowerCase();
    if (isLang(code)) return code;
  }
  return "pt";
}

const HTML_LANG: Record<Lang, string> = { pt: "pt-BR", en: "en", es: "es" };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (typeof content)[Lang] };
const I18n = createContext<Ctx>({ lang: "pt", setLang: () => {}, t: content.pt });

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => setLangState(detect()), []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {}
    try {
      // mantém o link compartilhável no idioma escolhido
      const url = new URL(window.location.href);
      if (l === "pt") url.searchParams.delete("lang");
      else url.searchParams.set("lang", l);
      window.history.replaceState(null, "", url);
    } catch {}
  }, []);

  return <I18n.Provider value={{ lang, setLang, t: content[lang] }}>{children}</I18n.Provider>;
}

export const useI18n = () => useContext(I18n);
