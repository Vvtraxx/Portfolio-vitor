"use client";

import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Image from "next/image"





export default function Home() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-delay"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white">

      {/* BACKGROUND CYBER GRID */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(0,255,170,0.08),transparent_40%)]" />

      <Navbar />
<section
  id="home"
  className="relative flex min-h-screen items-center justify-between px-16"
>
  {/* TEXTO ESQUERDA */}
  <div className="max-w-xl z-10">
    <p className="mb-2 text-gray-400 tracking-wide">
      Olá, eu sou
    </p>

    <h1 className="mb-4 text-6xl font-bold text-white neon leading-tight">
      Vitor Kloster
    </h1>

    <p className="text-2xl uppercase tracking-widest text-emerald-400">
      Desenvolvedor Front-end
    </p>
  </div>

 <div className="hero-photo-circle relative">
  <Image
    src="/Imagens/Logotipo3.png"
    alt="Vitor Kloster"
    fill
    className="object-cover"
  />
</div>


</section>


      {/* SOBRE */}
      <section
        id="sobre"
        className="reveal mx-auto max-w-4xl px-6 py-24"
      >
        <h2 className="mb-8 text-3xl font-bold text-emerald-400">
          Sobre mim
        </h2>

        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed text-lg">
            Programador em estágio inicial,
            <span className="font-semibold text-white">
              {" "}recém-formado
            </span>.
          </p>

          <p className="text-gray-300 leading-relaxed text-lg">
            Desenvolvedor Front-end focado em criar experiências modernas,
            performáticas e visualmente marcantes,
            <span className="font-semibold text-white">
              {" "}utilizando React e Next.js
            </span>.
          </p>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

      {/* SKILLS */}
      <section
        id="skills"
        className="reveal mx-auto max-w-4xl px-6 py-24"
      >
        <h2 className="mb-8 text-3xl font-bold text-emerald-400">
          Skills
        </h2>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {["HTML", "CSS", "JavaScript", "React", "Next.js"].map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-center text-gray-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:text-emerald-400 hover:shadow-lg hover:shadow-emerald-400/20"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto my-24 h-px max-w-4xl bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

      {/* PROJETOS */}
      <section
        id="projetos"
        className="reveal mx-auto max-w-6xl px-6 py-24"
      >
        <h2 className="mb-12 text-3xl font-bold text-emerald-400">
          Projetos
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Portfólio Pessoal",
              desc: "Site profissional focado em identidade visual e performance.",
              tech: "React • Next.js • Tailwind",
              delay: "0ms",
            },
            {
              title: "Sistema de Controle",
              desc: "Sistema para controle de despesas e usuários.",
              tech: "JavaScript • Lógica",
              delay: "150ms",
            },
            {
              title: "Projeto em Desenvolvimento",
              desc: "Projetos focados em Front-end moderno e experiências visuais.",
              tech: "Em andamento 🚧",
              delay: "300ms",
            },
          ].map((proj) => (
            <div
              key={proj.title}
              className="reveal-delay rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-400/20"
              style={{ transitionDelay: proj.delay }}
            >
              <h3 className="mb-2 text-xl font-semibold text-white">
                {proj.title}
              </h3>

              <p className="mb-4 text-sm text-gray-400">
                {proj.desc}
              </p>

              <span className="text-xs text-emerald-400">
                {proj.tech}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="mx-auto my-24 h-px max-w-4xl bg-white/10" />

      {/* CONTATO */}
      <section
        id="contato"
        className="reveal mx-auto max-w-4xl px-6 py-24 text-center"
      >
        <h2 className="mb-6 text-3xl font-bold text-emerald-400">
          Contato
        </h2>

        <p className="mb-10 text-gray-400">
          Quer conversar, trocar uma ideia ou ver mais do meu trabalho?
        </p>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <a
            href="mailto:vitorkloster1009@gmail.com"
            className="rounded-lg border border-emerald-400 px-6 py-3 text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-400 hover:text-black hover:shadow-lg hover:shadow-emerald-400/30"
          >
            Enviar Email
          </a>

          <a
            href="https://github.com/seugithub"
            target="_blank"
            className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
          >
            LinkedIn
          </a>
        </div>
      </section>

    </main>
  );
}
