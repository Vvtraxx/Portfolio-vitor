"use client";

import { useEffect, useState } from "react";

const lines = [
  "VK SYSTEM BIOS v1.0.9",
  "Copyright (C) 2026 Vitor Kloster",
  "-----------------------------------------",
  "Inicializando módulos...",
  "Verificando memória... OK",
  "Carregando interface gráfica...",
  "Aplicando configurações...",
  "Sistema pronto.",
];

export default function Loading() {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  // BIOS text animation
  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setVisibleLines((prev) => [...prev, lines[i]]);
      i++;

      if (i >= lines.length) clearInterval(interval);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Fake progress animation
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + Math.floor(Math.random() * 8);
      });
    }, 200);

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-black text-emerald-400 p-6">

      {/* LOGO */}
      <h1 className="mb-6 text-4xl font-bold tracking-widest neon">
        VK
      </h1>

      {/* BIOS TERMINAL */}
      <div className="mb-6 w-full max-w-2xl font-mono text-sm">
        {visibleLines.map((line, index) => (
          <p key={index} className="mb-1">
            {line}
          </p>
        ))}
        <span className="animate-blink">█</span>
      </div>

      {/* PROGRESS BAR TERMINAL STYLE */}
      <div className="w-full max-w-2xl font-mono text-xs mt-4">
        <p className="mb-2">
          Carregando sistema: {progress}%
        </p>

        <div className="w-full border border-emerald-400 p-1">
          <div
            className="h-3 bg-emerald-400 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="mt-6 text-xs uppercase tracking-widest text-gray-500">
        Inicializando sistema...
      </p>
    </div>
  );
}
