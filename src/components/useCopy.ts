"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCopy(text: string, ms = 2200) {
  const [copied, setCopied] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(t.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Sem permissão de clipboard: abre o app de e-mail como alternativa
      window.location.href = `mailto:${text}`;
      return;
    }
    setCopied(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setCopied(false), ms);
  }, [text, ms]);

  return { copied, copy };
}
